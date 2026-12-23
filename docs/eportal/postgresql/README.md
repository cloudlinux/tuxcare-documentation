# ePortal PostgreSQL Mode

In PostgreSQL mode, several ePortal nodes keep all their state in one shared PostgreSQL database. The database can be your own PostgreSQL server or Amazon RDS for PostgreSQL. A node holds nothing you need to back up, so you can replace a node or add one at any time. A load balancer spreads agents and admins across the nodes. PostgreSQL mode is production-ready from ePortal 4.0.

PostgreSQL mode is one of ePortal's two [high availability](/eportal/#high-availability) setups, and it is not [replication](/eportal/#replication). A replicated SQLite cluster gives each node its own database and copies changes between them. In PostgreSQL mode, the ePortal nodes share the database and replicate nothing.

## Requirements

* **PostgreSQL 16 or later,** on your own server or on Amazon RDS for PostgreSQL. A node refuses to start on an older server.
* **A distribution with the PostgreSQL driver.** PostgreSQL mode is not available on CentOS 7, Ubuntu 20.04 or Debian 11: their ePortal packages carry no PostgreSQL driver.
* **Every node reaches the patch source.** An ePortal node always runs in [cache mode](/eportal/#cache-mode): it downloads each deployed release's patch list itself, and fetches patches when agents ask for them. See [URLs to allow](/eportal/#urls-to-allow).
* **Every node's clock is in sync, with NTP.** See [Clock skew](#clock-skew).

### Host Requirements

These figures come from a load test of one ePortal 4.0 node serving 100,000 agents. The ePortal node's figures were measured. The PostgreSQL minimums, `shared_buffers`, the disk figures and `max_connections` for more than one node are computed from it: every run gave PostgreSQL 4 vCPU and its default settings. The test ran on KVM virtual machines, so the AWS types below match the vCPU and memory only.

**The PostgreSQL server:**

| Resource | Requirement |
|---|---|
| vCPU | 4 recommended, 2 minimum |
| Memory | 4 GB, with `shared_buffers` set to 1 GB |
| Disk | 20 GB SSD with at least 500 write IOPS. An 8 kB `fdatasync` in `pg_test_fsync` takes under 5 ms. |
| `max_connections` | Sized by [Connections](#connections). The default of 100 fits two nodes. |
| Network | A round trip of 2 ms or less to every node, in the same availability zone. |

**One ePortal node with 4 vCPU and 4 GB of memory serves 100,000 agents.** Over the test's peak hour it used at most 67% of its CPU and 1.4 GB of memory, and lost no check-in. With twice the agents, one node lost 11.5% of the check-ins.

**Give each ePortal node the disk of a cache-mode install:** 25 GB minimum and 50 GB recommended, on an SSD, as [Hardware Requirements](/eportal/#eportal-hardware-requirements) says. These figures are for ePortal 4.0 in PostgreSQL mode. The CPU and memory figures there are for a single SQLite install, from earlier tests.

**A container node needs `--sysctl net.unix.max_dgram_qlen=512`, whatever the number of agents.** Off the host network, its check-in socket queues only 10 lines, and drops a check-in when the queue is full. In the load test, a node with that default lost 3.9% of its check-ins at 100,000 agents. The figures above, the 200,000-agent run's included, were measured with 512. A package node needs nothing: systemd sets 512 on the host. See [The check-in socket's queue](/eportal/#the-check-in-sockets-queue).

**Run more nodes for either of two reasons:**

* **To keep serving while a node is down.** With one node, losing it or replacing it stops patch delivery until it is back. Agents keep the patches they loaded, but get no new ones, and their check-ins are not recorded. With two or more nodes, the load balancer sends agents to the others. An upgrade still stops every node, as [Upgrade and Roll Back](#upgrade-and-roll-back) says.
* **For more than 100,000 agents:** one node per 100,000. This figure is computed: the test ran one node only.

**Examples on AWS:**

| Host | Minimum | Recommended |
|---|---|---|
| ePortal, EC2 | c7i.xlarge (4 vCPU, 8 GiB) | c7i.xlarge, or m7i.xlarge (4 vCPU, 16 GiB) for memory to spare |
| PostgreSQL, EC2 with gp3 storage | m7i.large (2 vCPU, 8 GiB) | m7i.xlarge (4 vCPU, 16 GiB) |
| PostgreSQL, Amazon RDS | db.m7g.large (2 vCPU, 8 GiB) | db.m7g.xlarge (4 vCPU, 16 GiB) |

* **Burstable types are not recommended for either host:** t3, t3a, t4g, db.t3 and db.t4g. The load comes in bursts, and a type out of CPU credits slows to its baseline. If you use one, keep its Unlimited mode on.
* **The ePortal image is x86_64 only,** so use no Graviton type for the ePortal node. Graviton is fine for the database: ePortal only connects to it.
* **gp3 storage covers the disk minimum as it comes,** with 3,000 IOPS. Check the 5 ms `fdatasync` with `pg_test_fsync` on the volume.
* **ePortal needs no read replica.** Every node reads from and writes to the database `DATABASE_URI` names.

### Connections

**A node opens at most 35 connections at the default settings, plus 2 for each `kc.eportal` command running on it.** Size `max_connections` for every node, PostgreSQL's reserved connections (3 by default), and your other clients, such as monitoring and `psql`. For example, with one command running per node and 5 other clients:

* **Two nodes** need 2 × 37 + 3 + 5 = 82, so the default `max_connections` of 100 fits.
* **Three nodes** need 3 × 37 + 3 + 5 = 119, so set `max_connections` to 120 or more.

**Check your server's limit** in `psql`, as any user:

```sql
SELECT name, setting FROM pg_settings
 WHERE name IN ('max_connections', 'superuser_reserved_connections',
                'reserved_connections', 'rds.rds_superuser_reserved_connections');
```

The nodes and your other clients can use `max_connections` less `superuser_reserved_connections` and `reserved_connections`. Amazon RDS sets its default `max_connections` from the instance's memory, and keeps `rds.rds_superuser_reserved_connections` more for its own use, so leave room for those too.

To see how many connections each role holds now:

```sql
SELECT usename, count(*) FROM pg_stat_activity
 WHERE backend_type = 'client backend' GROUP BY usename;
```

On Amazon RDS, the CloudWatch metric `DatabaseConnections` shows the count over time.

## Set Up the Database

Create the role and the database once, as the database's admin user:

```sql
CREATE ROLE eportal LOGIN PASSWORD '<password>' NOSUPERUSER NOCREATEDB NOCREATEROLE;
GRANT eportal TO CURRENT_USER;  -- PostgreSQL 16: needed when the admin user is not a superuser, as on RDS
CREATE DATABASE eportal OWNER eportal;
\c eportal
GRANT USAGE, CREATE ON SCHEMA public TO eportal;
```

## Set Up a Node

**Each node takes its database connection settings from `/etc/eportal/config`.** The file holds the database password, so it belongs to root, with mode `0640`, in the group the service runs as. An ePortal node refuses to start on a file others may read or write. See [Config file permissions](/eportal/#config-file-permissions).

The file needs the two database connection settings, and the settings encryption key if the cluster uses one:

* `DATABASE_URI`: the database, as `postgresql://eportal:<password>@<endpoint>:5432/eportal`.
* `DATABASE_CA_BUNDLE`: the CA file that verifies the server's certificate. A URI with no `sslmode` connects with `verify-full`. The examples below use the CA bundle Amazon RDS publishes.
* `SETTINGS_ENCRYPTION_KEY`, if the cluster uses one: the same key on every node. A node with another key, or none, refuses to start on a database that uses one, and `kc.eportal cluster check` does not catch it. See [Settings encryption key](/eportal/#settings-encryption-key).

Leave out `NODE_URL`, `LEADER_URL` and `CACHE_MODE = False`: an ePortal node refuses to start with any of them. Leave `PATCHES_DATA_DATABASE_URI` unset too, so that it follows `DATABASE_URI`. A node refuses one that names another database.

Before a node's first start, run `kc.eportal cluster check`. It checks the settings, the file's owner and mode, and the database, and lists each problem with its fix. It changes nothing. Run it until it prints `All checks passed`.

### Package Node

1. Add the ePortal repository, as in [Manual installation](/eportal/#manual-installation) for your distribution, up to its install command.

2. Install the package without starting it:

   ```text
   # EPORTAL_NO_AUTOSTART=1 dnf install kcare-eportal                         # RPM
   # apt-get update && EPORTAL_NO_AUTOSTART=1 apt-get install kcare-eportal   # deb
   ```

3. Write the database connection settings and the CA file. The group is `nginx` on RPM and `eportal` on deb:

   ```text
   # install -d /etc/eportal
   # curl -fsS -o /etc/eportal/db-ca.pem https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem
   # touch /etc/eportal/config
   # chown root:nginx /etc/eportal/config
   # chmod 0640 /etc/eportal/config
   # cat > /etc/eportal/config <<EOL
   DATABASE_URI = 'postgresql://eportal:<password>@<endpoint>:5432/eportal'
   DATABASE_CA_BUNDLE = '/etc/eportal/db-ca.pem'
   EOL
   ```

4. Check the node, then start it:

   ```text
   # kc.eportal cluster check
   # systemctl start eportal
   ```

### Docker Node

**Keep the database password out of the container's variables.** A variable's value shows in `docker inspect`. Give the container its database connection settings in one of two ways:

* **A mounted `/etc/eportal/config`,** as the steps below do.
* **A secret file,** such as a Docker or Compose secret, named in `EPORTAL_DATABASE_URI_FILE`. `docker inspect` then shows only the path. See [With a secret file](#with-a-secret-file).

1. Write the database connection settings and the CA file on the host. The file's group is the group of the image's data directory:

   ```text
   # IMAGE=kernelcare/eportal:<version>
   # install -d /etc/eportal
   # curl -fsS -o /etc/eportal/db-ca.pem https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem
   # SVC=$(docker run --rm --entrypoint stat "$IMAGE" -c %g /var/lib/eportal/data)
   # touch /etc/eportal/config
   # chown root:"$SVC" /etc/eportal/config
   # chmod 0640 /etc/eportal/config
   # cat > /etc/eportal/config <<EOL
   DATABASE_URI = 'postgresql://eportal:<password>@<endpoint>:5432/eportal'
   DATABASE_CA_BUNDLE = '/etc/eportal/db-ca.pem'
   EOL
   ```

2. Check the node in a one-off container with the same mounts:

   ```text
   # docker run --rm -v /etc/eportal/config:/etc/eportal/config:ro \
       -v /etc/eportal/db-ca.pem:/etc/eportal/db-ca.pem:ro "$IMAGE" kc.eportal cluster check
   ```

3. Start the node with a data volume of its own:

   ```text
   # docker run -d --name eportal --restart unless-stopped -p 80:80 \
       --sysctl net.unix.max_dgram_qlen=512 \
       -v eportal-data:/var/lib/eportal/data \
       -v /etc/eportal/config:/etc/eportal/config:ro \
       -v /etc/eportal/db-ca.pem:/etc/eportal/db-ca.pem:ro "$IMAGE"
   ```

   Give each node its own volume, and never mount one that a SQLite install has used. The volume keeps the node's working data when you replace the container.

#### With a Secret File

Put the URI in a file of its own instead of `/etc/eportal/config`, and pass the CA file's path in a variable, as it holds no secret:

```text
# (umask 077; printf '%s\n' 'postgresql://eportal:<password>@<endpoint>:5432/eportal' > /etc/eportal/database-uri)
# docker run -d --name eportal --restart unless-stopped -p 80:80 \
    --sysctl net.unix.max_dgram_qlen=512 \
    -v eportal-data:/var/lib/eportal/data \
    -v /etc/eportal/database-uri:/run/secrets/database-uri:ro \
    -e EPORTAL_DATABASE_URI_FILE=/run/secrets/database-uri \
    -v /etc/eportal/db-ca.pem:/etc/eportal/db-ca.pem:ro \
    -e EPORTAL_DATABASE_CA_BUNDLE=/etc/eportal/db-ca.pem "$IMAGE"
```

* **Check the node first:** run `kc.eportal cluster check` in a one-off container with the same variables and mounts.
* **The container's user must be able to read the file.** The image runs as root, so a file only root reads does. If you start the container with `--user`, give that user read access.
* **A `SETTINGS_ENCRYPTION_KEY` goes the same way,** in a file named in `EPORTAL_SETTINGS_ENCRYPTION_KEY_FILE`. See [Secrets](/eportal/#secrets).

### After the First Node Starts

Create the admin user once, on any node. The user is in the shared database, so every node has it. `-p -` reads the password from stdin:

```text
# kc.eportal user -a -p - admin                          # package node
# docker exec -it eportal kc.eportal user -a -p - admin  # Docker node
```

Then put the nodes behind your load balancer:

* **End TLS at the load balancer,** and forward plain HTTP to port 80 on each node. Allow port 80 on the nodes from the load balancer only. ePortal reads the `X-Forwarded-Proto` header the load balancer sets. To serve HTTPS on the nodes instead, see [How to setup ePortal to use HTTPS](/eportal/#how-to-setup-eportal-to-use-https).
* **Point the agents at the load balancer's address,** as [Update agent configuration](/eportal/#update-agent-configuration) says.
* **Admins stay signed in when the load balancer moves them to another node.** Every node signs sessions with the [signing key](/eportal/#signing-key) the database keeps.

## What a Node Keeps Locally

**A node keeps nothing you need to back up.** Everything the nodes share is in the database. To rebuild a node, give it its [database connection settings](#set-up-a-node) and the CA file again, with any other setting it keeps in its file or variables, such as `SETTINGS_ENCRYPTION_KEY`, and start it. Keep a copy of those apart from the database: a `SETTINGS_ENCRYPTION_KEY` lives only in the node's file, variable or secret file, never in the database.

The node's data directory is its working data: `/var/lib/eportal` on a package node, and the data volume in a container. It holds the node's queue of background tasks, the patch lists of deployed releases, and the patch files it serves to agents. A node started on an empty directory recreates all of it from the database and the patch source.

A node that stops or is lost can drop a little data, and nothing reconciles it:

* **Tasks waiting in its queue are lost.** For example, a deploy an admin requested on that node a moment before. Repeat it from another node.
* **Check-ins it had queued are lost.** The servers' next check-ins bring their records up to date.
* **A report it was sending can be sent twice.** Another node takes the run over and sends it again.

## The Cluster Page

**Configure › System › Cluster lists every node that sent a heartbeat in the last minute.** The page exists only in PostgreSQL mode: a SQLite node has no Cluster page.

![Configure › System › Cluster with one node, eportal-1.example.com: its last start, its last heartbeat, a clock offset of -0.0 s, and Latest settings](/images/eportal-cluster.webp)

For each node, by hostname, it shows:

* **Last start** and **Last heartbeat**, in UTC. Each node sends a heartbeat every 10 seconds. A node missing from the list is down, frozen or cut off from the database.
* **Clock offset:** how far the node's clock was off the database's at that heartbeat, ahead (+) or behind (-). See [Clock skew](#clock-skew).
* **Settings:** **Latest settings**, or **Restart pending** with the settings that wait for the node's service to restart. A setting that applies without a restart reaches every node within about a second. Restart each node yourself after changing one that needs it: nothing restarts the nodes for you.

## Clock Skew

**Keep every node's clock within 5 seconds of the database's.** A node stamps the check-ins it records with its own clock, so a node far behind can leave check-ins out of a check-in report.

Each node measures its clock against the database's at every heartbeat. A node more than 5 seconds off, ahead or behind, is flagged in four places:

* **The Cluster page** marks it **Skewed**. **Not measured** means the heartbeat's round trip took over a second, or the node runs an older version.
* **Its log** says `This node's clock is <offset> s off the database's, past the 5 s limit: fix its time sync (NTP)`, once a day while it lasts.
* **The `eportal.node.clock_skewed` metric** counts each skewed heartbeat when [metrics](/eportal/metrics/#postgresql-mode-only) are on.
* **The doctor report** names it with its offset in `skewed_clocks_sec`.

ePortal never corrects a clock. Fix the node's time sync, for example with `chronyc tracking`. If every node reads off by the same amount, check the database server's clock.

## When the Database Is Unavailable

**While a node cannot reach the database, every page, API request and command that needs it fails, without retrying.** It waits at most `DATABASE_CONNECT_TIMEOUT` seconds, 10 by default, for the connection. Each says why:

* **Pages and the API** answer HTTP 503 with `ePortal cannot reach its database, so nothing was saved. Try again later.` The public API answers it in JSON, `{"error": "database-unavailable", "details": "<message>"}`.
* **The log** has one line per failed request, job or command, with no traceback: what failed, then the first line of the database driver's error, such as `connection failed` or `password authentication failed`.
* **Agents** get patch levels from nginx's cache while a cached answer lasts, up to a minute. A registration fails, and the agent gets an error.

The nodes reconnect on their own once the database is back. No restart is needed.

## Hold the Cluster's Writes

**`kc.eportal cluster read-only on` holds every node's writes, and lets reads go on.** An upgrade uses it, so that nothing is written after its snapshot. Run it on any one node:

```text
# kc.eportal cluster read-only on        # hold the writes
# kc.eportal cluster read-only status    # prints on or off, and where it comes from if not the role
# kc.eportal cluster read-only off       # let them through again
```

On a Docker node, run each as `docker exec eportal kc.eportal cluster read-only <on|status|off>`. A SQLite node refuses the command: it has no cluster to hold.

While the writes are held:

* **Agents keep getting their patches.** For a second or two after each switch, an agent request may fail with HTTP 503, as the nodes open new database sessions. The agent retries it 3 seconds later, and up to 4 times, so the request gets through once the switch ends.
* **Check-ins are dropped, and registrations fail.** The `eportal.dropped_checkins` metric counts the dropped check-ins.
* **Pages and the API answer every write with HTTP 503,** and `The database is read-only while the cluster is upgraded, so nothing was saved. Try again once the upgrade finishes.` Reads still answer. Signing in writes an audit record, so it fails too. An API client that signs in with Basic credentials fails on every request, and one with an API key reads as before.
* **A `kc.eportal` command that writes fails** with the same message.

The User Log records who switched it, under the action `cluster-read-only`.

## Upgrade and Roll Back

**Upgrade every node at once: hold the cluster's writes, take a snapshot, stop every node, then upgrade.** Rolling upgrades are not supported. A node left running while another migrates the database runs its old code against the new schema.

1. **Download the new version on every node,** so that the nodes are down only for the upgrade itself:

   ```text
   # dnf upgrade --downloadonly kcare-eportal                          # RPM
   # apt-get update && apt-get install --download-only kcare-eportal   # deb
   # docker pull kernelcare/eportal:<new version>                      # Docker
   ```

2. **Hold the cluster's writes:** `kc.eportal cluster read-only on`.

3. **Take a snapshot of the database,** for example an RDS snapshot or a `pg_dump`. It is your only way back. It also holds the [signing key](/eportal/#signing-key): protect it as that section says.

4. **Stop every node:** `systemctl stop eportal`, or `docker stop eportal`.

5. **Upgrade one node, and start it.** Its start migrates the database, even with the writes held.

   * **Package node:**

     ```text
     # EPORTAL_NO_AUTOSTART=1 dnf upgrade kcare-eportal                          # RPM
     # apt-get update && EPORTAL_NO_AUTOSTART=1 apt-get install kcare-eportal   # deb
     # kc.eportal cluster check
     # systemctl start eportal
     ```

   * **Docker node:** remove the container with `docker rm eportal`, and start one of the new image with the same volume and mounts, as in [Docker node](#docker-node).

   The node is up when `/admin/login` answers HTTP 200, and its log says `This node runs as installation <id>`. A start that fails to migrate rolls the migration back and leaves the database as it was.

6. **Upgrade and start the other nodes** the same way. They find the database migrated.

7. **Let the writes through:** `kc.eportal cluster read-only off`.

**Starting several upgraded nodes at once is safe.** The first one migrates the database under a lock in the database. Each other node waits for that migration to finish, then finds the database migrated and starts as usual, so its start takes as long as the migration. An older package refuses to start on a database a newer one migrated, and its log says to install the version the other nodes run.

### Roll Back

**Rolling back means restoring the snapshot.** On SQLite, installing the previous package walks the schema back. In PostgreSQL mode it doesn't: the previous package finds a schema it doesn't know, and refuses to start until the database is restored.

1. **Stop every node.**

2. **Restore the snapshot.** RDS restores a snapshot into a new instance: point `DATABASE_URI` on every node at its endpoint. The restore brings back the [signing key](/eportal/#signing-key) the snapshot holds.

3. **Let the writes through on the restored database.** Its role is still read-only. Run this in `psql`, as the role in `DATABASE_URI`:

   ```sql
   BEGIN READ WRITE;
   ALTER ROLE CURRENT_USER RESET default_transaction_read_only;
   COMMIT;
   ```

4. **Install the previous version on every node, and start them:**

   ```text
   # dnf downgrade kcare-eportal-<version>                        # RPM
   # apt-get install --allow-downgrades kcare-eportal=<version>   # deb
   ```

   On a Docker node, start a container of the previous image with the same volume and mounts.

Everything the cluster recorded after the snapshot is lost, such as servers registered and settings saved since you let the writes through.

If a node's start then fails with `Can't locate revision identified by '<revision>'` after `[spooler] Upgrading to revision "head"`, delete `spooler.sqlite`, and any `spooler.sqlite-wal` and `spooler.sqlite-shm` beside it, from the node's data directory. Then start the node again. It loses only the tasks it had queued.

## Move from SQLite to PostgreSQL, and Back

**`/usr/share/kcare-eportal/copydb.py` copies a SQLite install of ePortal 4.0 or later, whole, into an empty PostgreSQL database.** An install on an earlier version upgrades to 4.0 on SQLite first. It carries every table: users, keys, servers, feeds, deploy status, the User Log, check-in history, and the settings with their encrypted secrets and the signing key. It also carries the installation ID. Nobody registers or signs in again: the users, the servers and the signing key all move. The copy changes nothing on the SQLite side. The same command copies the data back.

[Export and import](/eportal/#export-and-import) are not a move. They copy an installation's data into another ePortal, which keeps its own installation ID and signing key, and they never carry the history.

### Before You Move

* **Create the database,** as [Set up the database](#set-up-the-database) says. It must hold no table.
* **Move from a distribution PostgreSQL mode supports.** The copy needs the PostgreSQL driver, which the packages for CentOS 7, Ubuntu 20.04 and Debian 11 don't have, so it can't run there.
* **Upgrade the SQLite install to ePortal 4.0 or later, and start it once.** `copydb.py` ships with 4.0, and refuses a SQLite install the installed version has not migrated yet. The ePortal nodes in PostgreSQL mode run that same version.
* **Remove `CACHE_MODE = False` from `/etc/eportal/config`,** if it is there. If it was saved in the UI, run `kc.eportal settings unset CACHE_MODE`.
* **Releases you deployed from an archive do not move.** ePortal nodes serve patches from the patch source only. The copy leaves those releases out and names them in a warning. Agents on a level one of them added move back to the newest level the copy holds, or get none if their feed holds no such level. To keep them where they are, deploy a release from the patch source to their feed first, one that covers their kernel at that level or later.

### Move a Package Node

The service is down from step 2 to step 5.

1. **Store the settings from the config files in the database,** so that every ePortal node reads them there:

   ```text
   # kc.eportal settings import --dry-run
   # kc.eportal settings import
   ```

   It prints what it stored, and under `Not imported` the settings it leaves in the files. Keep those in the file in step 4.

2. **Stop ePortal:**

   ```text
   # systemctl stop eportal
   ```

3. **Copy.** Pass the database's URI on stdin, which keeps the password off the command line. Use the role the node will run as: the copy creates the tables, and that role owns them.

   ```text
   # curl -fsS -o /etc/eportal/db-ca.pem https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem
   # echo "DATABASE_CA_BUNDLE = '/etc/eportal/db-ca.pem'" >> /etc/eportal/config
   # echo 'postgresql://eportal:<password>@<endpoint>:5432/eportal' | /usr/share/kcare-eportal/copydb.py --to -
   ```

   When it ends, it prints one line per table with the number of rows it copied, as `<table>: <rows>`, then `Copied <N> tables, <M> rows`, and last any warning. The copy is one transaction. A copy that fails leaves the database empty. A copy it refuses prints the reason, with its fix, then `Nothing was copied: the target is as it was`.

4. **Add the database to `/etc/eportal/config`,** as [Set up a node](#set-up-a-node) describes:

   ```text
   # echo "DATABASE_URI = 'postgresql://eportal:<password>@<endpoint>:5432/eportal'" >> /etc/eportal/config
   ```

   * **Keep `SETTINGS_ENCRYPTION_KEY`,** and every other setting step 1 left in the file. The copied secrets are encrypted with that key, and a node with another key, or none, refuses to start.
   * **Remove `NODE_URL` and `LEADER_URL`.**

5. **Check, and start:**

   ```text
   # kc.eportal cluster check
   # systemctl start eportal
   ```

   The node logs `This node runs as installation <id>`, with the ID the SQLite node had. Sign in with the same users as before.

**To run the ePortal node on a new host,** run steps 1 to 3 where ePortal runs now: the copy reads the SQLite files there and writes them into the database. Then set up the new host as a [package node](#package-node) of the same version, with every setting step 1 left in the old host's files, `SETTINGS_ENCRYPTION_KEY` included. Copy nothing from `/var/lib/eportal`: the new node takes everything from the database and the patch source.

### Move a Docker Node

Stop the container, and run `copydb.py` in a one-off container on the same data volume, with the image of the version the install runs. In this example, the SQLite install's data volume is `eportal-data`:

```text
# IMAGE=kernelcare/eportal:<the version the install runs>
# install -d /etc/eportal
# curl -fsS -o /etc/eportal/db-ca.pem https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem
# docker stop eportal
# echo 'postgresql://eportal:<password>@<endpoint>:5432/eportal' |
    docker run --rm -i -v eportal-data:/var/lib/eportal/data \
        -v /etc/eportal/db-ca.pem:/etc/eportal/db-ca.pem:ro \
        -e EPORTAL_DATABASE_CA_BUNDLE=/etc/eportal/db-ca.pem \
        "$IMAGE" /usr/share/kcare-eportal/copydb.py --to -
```

Pass the one-off container every setting the stopped one had, as it had them: as variables, mounted files, or secret files such as Docker or Compose secrets, named in `EPORTAL_<NAME>_FILE`. See [Secrets](/eportal/#secrets). Then start the ePortal node as in [Docker node](#docker-node), on a new data volume, with every other variable, mounted file and secret the stopped container had, `EPORTAL_SETTINGS_ENCRYPTION_KEY` included. Leave out `EPORTAL_CACHE_MODE=false`, `EPORTAL_NODE_URL` and `EPORTAL_LEADER_URL`: the node refuses to start with any of them. The stopped container still holds the name `eportal`: remove it first with `docker rm eportal`, which keeps its volume.

### Move a Replicated SQLite Cluster

**Upgrade every node to the same version, 4.0 or later, then copy from one node, once the nodes agree and every node is stopped.** Any node will do: once the nodes agree, they hold the same data. The PostgreSQL install keeps the installation ID of the node you copy from, and takes the settings from its config files only, so pick the node whose files hold the settings every node should have.

1. **Run step 1 of [Move a package node](#move-a-package-node) on that node.** The settings it stores replicate to the other nodes.
2. **Take every node out of the load balancer,** so that agents and admins stop writing.
3. **Wait until the nodes agree.** Run `kc.eportal replication --status` on every node, wait ten seconds, and run it again. The nodes agree when, between the two runs, `oplog_last_id` did not change on any node, and every entry under `leaders` has `"stopped": null`, a larger `last_sync` and the same `last_id`. If any of them changed, run both rounds again.
4. **Stop every node,** and check each with `systemctl is-active eportal`.
5. **Run steps 3 to 5 on that node.** The PostgreSQL install keeps its installation ID.
6. **Retire each other node, or point it at the database.** Write its `/etc/eportal/config` as on the node you copied from, with the [database connection settings](#set-up-a-node) and without `NODE_URL` and `LEADER_URL`, then run `kc.eportal cluster check` and start it. Don't run `copydb.py` on it: the node takes the data the database already holds.
7. **Put the nodes back in the load balancer.**

### Move Back to SQLite

**You can revert the configuration, which drops what changed on PostgreSQL, or copy the data back.** Either way you get one SQLite node. A node that has run on PostgreSQL refuses to start on SQLite while a `postgresql-mode` marker is in its data directory: `/var/lib/eportal/postgresql-mode` on a package node, and `/var/lib/eportal/data/postgresql-mode` in a container.

#### On a Package Node

**Reverting the configuration returns the node to its state at the move.** Everything written on PostgreSQL since is lost: servers registered, check-ins, settings saved, releases deployed.

```text
# systemctl stop eportal
# rm /var/lib/eportal/postgresql-mode
# systemctl start eportal
```

Between the second and the third command, restore `/etc/eportal/config` as it was before the move.

**To keep what changed on PostgreSQL, copy it back** on one node:

1. **Stop every node,** and wait a minute. The copy refuses while the database lists a node as live.
2. **Move the old SQLite files aside.** The copy refuses to write over them:

   ```text
   # mkdir /var/lib/eportal/before-move
   # mv /var/lib/eportal/data.sqlite* /var/lib/eportal/patches-data.sqlite* /var/lib/eportal/before-move/
   ```

3. **Copy,** while `/etc/eportal/config` still names the PostgreSQL database:

   ```text
   # /usr/share/kcare-eportal/copydb.py --to sqlite
   ```

4. **Switch the config back.** Remove `DATABASE_URI`, `PATCHES_DATA_DATABASE_URI` and `DATABASE_CA_BUNDLE` from `/etc/eportal/config`. Keep `SETTINGS_ENCRYPTION_KEY`, and add `CACHE_MODE = True`: the copy carries each release's deploy status but not its patch files, and a node in cache mode downloads what it lacks from the patch source. Then remove the marker:

   ```text
   # rm /var/lib/eportal/postgresql-mode
   ```

5. **Start:** `systemctl start eportal`.

#### On a Docker Node

**To revert, start a container with the SQLite install's old settings on its original data volume.** The move left that volume as it was, and the ePortal node ran on a volume of its own, so the original holds no marker. Everything written on PostgreSQL since is lost.

**To keep what changed on PostgreSQL, copy it back into a new data volume:**

1. **Stop every node,** and wait a minute. The copy refuses while the database lists a node as live.
2. **Copy** in a one-off container with the ePortal node's settings and a new volume, here `eportal-sqlite`:

   ```text
   # docker run --rm -v eportal-sqlite:/var/lib/eportal/data \
       -v /etc/eportal/config:/etc/eportal/config:ro \
       -v /etc/eportal/db-ca.pem:/etc/eportal/db-ca.pem:ro \
       "$IMAGE" /usr/share/kcare-eportal/copydb.py --to sqlite
   ```

3. **Start the SQLite node on `eportal-sqlite`,** with settings that leave out `DATABASE_URI`, `PATCHES_DATA_DATABASE_URI` and `DATABASE_CA_BUNDLE`. Keep the same `SETTINGS_ENCRYPTION_KEY`, and set `EPORTAL_CACHE_MODE=true`, for the reason step 4 of the package node gives. No ePortal node in PostgreSQL mode started on the new volume, so it holds no marker.

## What Works Differently

* **Commands that write files on one node only are refused:** `kc.eportal kcare add-stub` and `kc.eportal signatures update-from-file`. The other nodes would never get the files.
* **Deploying a release from an archive is refused.** Patches come from the patch source, through the cache.
* **The built-in backup refuses to run.** `kc.eportal backup` and `backup-db` cover only SQLite, and `restore` refuses to restore the database or the installation ID. Back up the database with its own tooling, such as snapshots or point-in-time recovery, and keep a copy of `/etc/eportal/config` and the CA file. Every copy of the database holds the [signing key](/eportal/#signing-key). See [Backup and restore](/eportal/#backup-and-restore) for SQLite.
* **Each scheduled job, such as the automatic update or the stats report, runs on one node at a time.** Runs missed while every node was down are not all caught up: once a node is back, the job runs once, then keeps its schedule.
* **Nodes can disagree for up to a minute after a deploy.** nginx caches each answer to an agent's `/latest` for a minute.
