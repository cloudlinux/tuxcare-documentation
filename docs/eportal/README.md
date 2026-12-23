---
sidebarDepth: 4
---

<!-- markdownlint-disable MD014 MD033 MD029 MD049 MD034 MD051-->

# ePortal

TuxCare ePortal is the web management console dedicated to KernelCare Enterprise live patch management.

ePortal software can help protect servers located behind the firewall (i.e. with no internet access) and can be installed both on-premises and in the cloud.

![ePortal architecture: inside a private network, the administrator and hosts connect to NGINX on the ePortal instance, which serves patches from the file system; a task scheduler gets the latest info from patches.kernelcare.com, and a proxy forwarder gets the agent from repo.cloudlinux.com](/images/eportal-overview.svg)

## ePortal Hardware Requirements

**Disk:**

| Installation mode | Minimum | Recommended |
|-------------------|---------|-------------|
| Default (mirror all distros) | 1 TB | 2 TB |
| With distro filter | Scales with the subset of mirrored distros | — |
| [Cache mode](#cache-mode) | 25 GB | 50 GB |

* SSD with at least 100 IOPS
* Plan for additional growth of about 4–5 GiB/month

:::tip Note
SSD-based storage is a crucial requirement for ePortal server.
:::

:::tip Reducing disk usage
If full mirroring is not required, the footprint can be reduced significantly by:

* Enabling [cache mode](#cache-mode) during installation — patchsets are served on demand from TuxCare instead of stored locally.
* Limiting the set of mirrored distros via the **Patch Source** configuration — only the selected distros are downloaded.
* Running `kc.eportal --clean-releases` regularly to purge obsolete patchsets. See [Clean obsolete releases](#clean-obsolete-releases).
:::

**CPU:**

As far as other requirements concerned, we have tested the following configuration and the following number of connected servers:

* 10k of connected machines is the maximum for the following requirements:
  * VM
  * 1 VCPU
  * 1 GB RAM

* 75k of connected machines is the maximum for the following requirements:
  * Core i5
  * 1 CPU
  * 4 GB RAM

For several nodes on one PostgreSQL database, see [Host requirements](/eportal/postgresql/#host-requirements).

## Installation

To run several ePortal nodes for one fleet, see [High availability](#high-availability).

::: tip Note
If you are installing for the first time, please confirm with our sales engineering team at [sales@tuxcare.com](mailto:sales@tuxcare.com) **BEFORE** trying the installation via the documentation below. Support tickets resulting from not following this recommendation will not be accepted.
:::

To serve ePortal over HTTPS with a certificate from your own CA, follow [ePortal with a private CA certificate](/eportal/private-ca/) once ePortal is installed.

ePortal is compatible with 64-bit versions of EL7/8/9 based distros like CentOS 7/8, AlmaLinux 8/9/10, Ubuntu 20.04/22.04/24.04/26.04 and Debian 11/12/13

## Automated Installation Script

TuxCare provides an automated installation script that simplifies the ePortal installation and configuration process. The script handles repository setup, package installation, and initial configuration.

### Supported Distributions

The installer script supports the following distributions:

**RHEL-based:**
* AlmaLinux 8, 9, 10
* Red Hat Enterprise Linux (RHEL) 8, 9, 10
* Oracle Linux (OEL) 8, 9, 10

**Debian-based:**
* Debian 11, 12, 13
* Ubuntu 20.04, 22.04, 24.04, 26.04

### Main Features

The installer script automates the following:

* **Repository Configuration**: Automatically configures the required repositories (Nginx and TuxCare ePortal)
* **Package Installation**: Installs ePortal and all required dependencies
* **Service Validation**: Verifies that ePortal service is properly installed and running
* **Admin Password Setup**: Interactive configuration of the admin user password
* **Cache Mode Configuration**: Optional configuration to enable patch caching mode (reduces disk space requirements)
* **Business Units Configuration**: Optional setup for multi-tenant business unit isolation
* **Proxy Configuration**: Optional proxy server configuration for environments requiring it
* **SSL Certificate Setup**: Optional Let's Encrypt SSL certificate installation and configuration
* **Firewall Configuration**: Automatically configures firewall rules for HTTP/HTTPS access

### Using the Installation Script

Download and run the installer script:

```text
# curl -O https://repo.cloudlinux.com/kcare-eportal/eportal_installer.sh
# chmod +x eportal_installer.sh
# ./eportal_installer.sh
```

The script will:
1. Detect your Linux distribution and version
2. Configure the necessary repositories
3. Install ePortal and dependencies
4. Guide you through interactive configuration steps
5. Optionally configure SSL certificates

After installation, you can access ePortal at `http://YOUR_SERVER_IP/admin` using the admin credentials you configured during installation.

:::tip Note
The installer script requires root privileges and will prompt you to agree to the terms before proceeding.
:::

## Manual Installation

If you prefer to install ePortal manually or need more control over the installation process, follow the instructions below.

### RHEL-based distros

For installation and workability of ePortal the Nginx web server is required. We recommend to use stable version from the official Nginx repository:

```text
# cat > /etc/yum.repos.d/nginx.repo <<EOL
[nginx]
name=nginx stable repo
baseurl=https://nginx.org/packages/centos/\$releasever/\$basearch/
gpgcheck=1
enabled=1
gpgkey=https://nginx.org/keys/nginx_signing.key
module_hotfixes=true
EOL
```

You can find more information at [https://nginx.org/en/linux_packages.html#stable](https://nginx.org/en/linux_packages.html#stable)

Setup ePortal repo:

```text
# cat > /etc/yum.repos.d/kcare-eportal.repo <<EOL
[kcare-eportal]
name=KernelCare ePortal
baseurl=https://www.repo.cloudlinux.com/kcare-eportal/\$releasever/\$basearch/
enabled=1
gpgkey=https://repo.cloudlinux.com/kernelcare/RPM-GPG-KEY-KernelCare-rsa4096
gpgcheck=1
EOL
```

:::tip Note
If you are using CentOS7, starting from ePortal version 2.4-2, it's necessary to install the `centos-release-scl` package.
You can do so with the following command:

```text
# yum install centos-release-scl
```

For RHEL7 users, you'll need to enable the necessary repositories to ensure access to the required packages. Use the subscription-manager utility with the following commands:

```text
# subscription-manager repos --enable rhel-7-server-optional-rpms
# subscription-manager repos --enable rhel-server-rhscl-7-rpms
```

For Oracle Linux 7 users, similar to CentOS7, you need to install the oracle-softwarecollection-release-el7 package. This can be done using the following command:

```text
# yum install oracle-softwarecollection-release-el7
```

:::

Install ePortal:

```text
# yum install -y kcare-eportal
```

### Ubuntu 20.04

Setup ePortal repo:

```text
# apt update && apt install -y --no-install-recommends curl ca-certificates

# curl https://repo.cloudlinux.com/kernelcare/kernelcare.gpg -o /usr/share/keyrings/kcare-eportal.gpg

# cat > /etc/apt/sources.list.d/kcare-eportal.list <<EOL
deb [signed-by=/usr/share/keyrings/kcare-eportal.gpg] https://repo.cloudlinux.com/kcare-eportal/20.04 focal main
EOL
```

Install ePortal:

```text
# apt update && apt install -y --no-install-recommends kcare-eportal
```

### Ubuntu 22.04

Setup ePortal repo:

```text
# apt update && apt install -y --no-install-recommends curl ca-certificates

# curl https://repo.cloudlinux.com/kernelcare/kernelcare.gpg -o /usr/share/keyrings/kcare-eportal.gpg

# cat > /etc/apt/sources.list.d/kcare-eportal.list <<EOL
deb [signed-by=/usr/share/keyrings/kcare-eportal.gpg] https://repo.cloudlinux.com/kcare-eportal/22.04 jammy main
EOL
```

Install ePortal:

```text
# apt update && apt install -y --no-install-recommends kcare-eportal
```

### Ubuntu 24.04

Setup ePortal repo:

```text
# apt update && apt install -y --no-install-recommends curl ca-certificates

# curl https://repo.cloudlinux.com/kernelcare/kernelcare.gpg -o /usr/share/keyrings/kcare-eportal.gpg

# cat > /etc/apt/sources.list.d/kcare-eportal.list <<EOL
deb [signed-by=/usr/share/keyrings/kcare-eportal.gpg] https://repo.cloudlinux.com/kcare-eportal/24.04 noble main
EOL
```

Install ePortal:

```text
# apt update && apt install -y --no-install-recommends kcare-eportal
```

### Ubuntu 26.04

Setup ePortal repo:

```text
# apt update && apt install -y --no-install-recommends curl ca-certificates

# curl https://repo.cloudlinux.com/kernelcare/kernelcare.gpg -o /usr/share/keyrings/kcare-eportal.gpg

# cat > /etc/apt/sources.list.d/kcare-eportal.list <<EOL
deb [signed-by=/usr/share/keyrings/kcare-eportal.gpg] https://repo.cloudlinux.com/kcare-eportal/26.04 resolute main
EOL
```

Install ePortal:

```text
# apt update && apt install -y --no-install-recommends kcare-eportal
```

### Debian 11

```text
# apt update && apt install -y --no-install-recommends curl ca-certificates

# curl https://repo.cloudlinux.com/kernelcare/kernelcare.gpg -o /usr/share/keyrings/kcare-eportal.gpg

# cat > /etc/apt/sources.list.d/kcare-eportal.list <<EOL
deb [signed-by=/usr/share/keyrings/kcare-eportal.gpg] https://repo.cloudlinux.com/kcare-eportal/debian/11 kcare main
EOL
```

Install ePortal:

```text
# apt update && apt install -y --no-install-recommends kcare-eportal
```

### Debian 12

```text
# apt update && apt install -y --no-install-recommends curl ca-certificates

# curl https://repo.cloudlinux.com/kernelcare/kernelcare.gpg -o /usr/share/keyrings/kcare-eportal.gpg

# cat > /etc/apt/sources.list.d/kcare-eportal.list <<EOL
deb [signed-by=/usr/share/keyrings/kcare-eportal.gpg] https://repo.cloudlinux.com/kcare-eportal/debian/12 kcare main
EOL
```

Install ePortal:

```text
# apt update && apt install -y --no-install-recommends kcare-eportal
```

### Debian 13

```text
# apt update && apt install -y --no-install-recommends curl ca-certificates

# curl https://repo.cloudlinux.com/kernelcare/kernelcare.gpg -o /usr/share/keyrings/kcare-eportal.gpg

# cat > /etc/apt/sources.list.d/kcare-eportal.list <<EOL
deb [signed-by=/usr/share/keyrings/kcare-eportal.gpg] https://repo.cloudlinux.com/kcare-eportal/debian/13 kcare main
EOL
```

Install ePortal:

```text
# apt update && apt install -y --no-install-recommends kcare-eportal
```

### Docker image

ePortal runs from the `kernelcare/eportal` image, configured by environment variables and a data volume.

:::tip Note
For production deployments, use the `-d` flag (detached mode) to run the container in the background. For interactive testing or debugging, you can use `-it` flags instead.
:::

Simple run:

```text
docker run -d --rm --network=host kernelcare/eportal:latest
```

Run with persistent volume:

```text
docker run -d --rm --network=host \
    -v eportal-volume:/var/lib/eportal/data/ \
    kernelcare/eportal:latest
```

or mount:

```text
docker run -d --rm --network=host \
    -v /var/lib/eportal/data:/var/lib/eportal/data/ \
    kernelcare/eportal:latest
```

To create the first admin user, run `kc.eportal` in the running container. `-p -` reads the password from stdin, so it stays out of `ps` and the shell history. At a terminal, type the password at the prompt, which doesn't echo it:

```text
docker exec -it <container-id> kc.eportal -a admin -p -
```

In a script, pipe the password in as one line:

```text
printf '%s\n' "$ADMIN_PASSWORD" | docker exec -i <container-id> kc.eportal -a admin -p -
```

#### Users the container runs as

**Started as root, as in the examples above, ePortal's Python processes run as the owner of the data directory.** That is `nginx` for the image's own directory and for a new named volume, and root for a root-owned host mount.

* uwsgi's main process, its HTTP router and nginx's main process stay root. The nginx workers run as `nginx` whoever owns the directory.
* Each start gives the owner any file under the data directory that root owns, such as files an earlier image created. It logs a warning for a file it can't change. On a large `resources/` directory this takes a few seconds.

**To run as another user, pass `--user` with that user's uid and gid.** The image has nothing world-writable, and nginx writes nothing into it, so any uid and group work.

* Mount a volume or a host folder owned by that uid.
* `--network=host` can't be used in this mode.
* Give the group too, `--user <uid>:<gid of the host folder>`. Docker runs a bare `--user <uid>` in group 0, which can't read a file in the folder's group, such as a mounted config file.

```text
docker run -d --rm -p 80:80 --sysctl net.unix.max_dgram_qlen=512 \
    -v /var/lib/eportal/data:/var/lib/eportal/data/ \
    --user <uid>:<gid> kernelcare/eportal:latest
```

**nginx's configuration is rendered at each start, into `/tmp/eportal-nginx`.** The folder is made afresh, owned by the user the container runs as. nginx keeps its pid file and temporary files there and logs to the container's output. To apply a setting that the nginx configuration carries, restart the container.

#### The check-in socket's queue

**Off the host network, start the container with `--sysctl net.unix.max_dgram_qlen=512`.** That covers `-p 80:80` and `--user`. nginx hands each agent check-in to ePortal through a Unix socket, and drops a check-in without logging it when the socket's queue is full. A container's own network namespace starts with a queue of 10.

* With `--network=host`, the host's value applies, and Docker refuses a `net.*` sysctl. systemd sets 512 on the host. On a host without systemd, set it with `sysctl -w net.unix.max_dgram_qlen=512`, keep it in `/etc/sysctl.d/`, and restart the container.
* In a compose file, set `sysctls: [net.unix.max_dgram_qlen=512]` on the ePortal service.
* A start with a queue under 512 logs `the check-in socket queues only <N> lines`.

#### Environment variables

**Every setting the image doesn't fix is set by a variable named `EPORTAL_` and the setting's name.** For example, `EPORTAL_REDUCED_REPORT` sets `REDUCED_REPORT`. A file mounted at `/etc/eportal/config` sets any setting, and overrides a variable.

* A variable that names no setting, or a setting that no variable sets, such as `EPORTAL_BASE_DIR`, is logged as a warning at start.
* The patch source is taken whole, and only with `EPORTAL_PATCH_SOURCE_USER`. Its URL or password set without the user sets nothing and is logged as a warning, by name, never by value.
* A boolean accepts `1`, `y`, `yes`, `t`, `true`, `on` and `0`, `n`, `no`, `f`, `false`, `off`, in any case. A list is comma-separated.
* A value its setting refuses aborts the start and names the variable, so a typo can't leave a setting at its default. An unset, empty or blank variable keeps the default.

For example, to send reduced stats:

```text
docker run -d --rm --network=host \
    -e EPORTAL_REDUCED_REPORT=1 \
    -v eportal-volume:/var/lib/eportal/data/ \
    kernelcare/eportal:latest
```

[All settings](#all-settings) lists every setting. A variable sets each one but those the table says no variable sets.

#### Secrets

**A secret set through a variable is visible to anyone who can run `docker inspect` on the container.** That covers `EPORTAL_PATCH_SOURCE_PASSWORD`, `EPORTAL_REPLICATION_SHARED_KEY`, `EPORTAL_OIDC_CLIENT_SECRET`, `EPORTAL_SETTINGS_ENCRYPTION_KEY`, and each variable that holds a URL, such as `EPORTAL_DATABASE_URI`, as a URL may carry a password.

To keep a secret out of `docker inspect`, put it in a mounted file and name the file in `EPORTAL_<NAME>_FILE`. `docker inspect` then shows only the path:

```text
docker run -d --network=host \
    -v /etc/eportal/database-uri:/run/secrets/database-uri:ro \
    -e EPORTAL_DATABASE_URI_FILE=/run/secrets/database-uri \
    -v eportal-volume:/var/lib/eportal/data/ \
    kernelcare/eportal:latest
```

* The value is the file's text, less one trailing newline. The container's user must be able to read the file.
* The start aborts if both `EPORTAL_<NAME>` and `EPORTAL_<NAME>_FILE` are set, if the file is empty or not UTF-8 text, or if the variable holds no secret, such as `EPORTAL_PATCH_SOURCE_USER`. The error names the variables or the path, never the value.

A mounted `/etc/eportal/config` keeps secrets out of `docker inspect` too.

**The image carries no signing key, and you set none.** See [Signing key](#signing-key).

#### Mounted config file

**Keep a mounted `/etc/eportal/config` owned by root, mode `0640`, in the group that owns the container's data directory.** The file may hold secrets. A node on PostgreSQL refuses to start when others may read it or the data directory's group can't, and a node on SQLite logs a warning. To set the owner and mode, read the data directory's group from the image, then apply it to the host file:

```text
SVC=$(docker run --rm <your -v options> --entrypoint stat kernelcare/eportal:<version> -c %g /var/lib/eportal/data)
sudo chown root:"$SVC" /etc/eportal/config && sudo chmod 0640 /etc/eportal/config
```

With `--user`, you can instead keep the file `0600`, owned by that uid.

#### Image upgrade and downgrade

**Upgrading or downgrading the image usually needs no extra steps.** Before you move from 3.x to 4.0, read [Upgrading to 4.0](#upgrading-to-40).

Images before 4.0 made the data directory and its `arch`, `resources`, `user-resources`, `reports` and `cache` directories world-writable, and a volume keeps the modes it was first filled with. Each 4.0 start removes the world's write bit from those six directories, and logs a warning for one it can't change.

Special cases of downgrading:
  * Downgrade **from** versions <= 2.11-1 is not supported
  * Downgrade **to** versions <= 2.11-1 requires additional steps.
    For example, having data dir created with kernelcare/eportal:2.12-1,
    you want to downgrade to kernelcare/eportal:2.8-1.
    First, make a backup of eportal-volume, then proceed with
```text
    docker run --rm -v eportal-volume:/var/lib/eportal/data --entrypoint=python3.8 \
        -it kernelcare/eportal:2.8-1 /var/lib/eportal/data/migration/migratedb.py
```
Then you can use kernelcare/eportal:2.8-1 image to run container as usual.

## Upgrading to 4.0

**Upgrading from 3.x signs everyone out once, and pauses replication until every node runs 4.0.** Read this section before you upgrade a package install or a container.

### What changes for every install

* **Everyone signs in again once.** ePortal 4.0 signs sessions with a new [signing key](#signing-key), so the sessions 3.x signed stop working.
* **`SECRET_KEY` is ignored.** If a config file, the container's environment or an env file still sets it, the start logs one warning that names where, never the value. Keep it only while you may roll back to 3.8, which signs with it. The package upgrade removes the `SECRET_KEY` file that earlier packages generated, and leaves one you wrote yourself.
* **Agent registration tokens issued before the upgrade stop working, unless `REPLICATION_SHARED_KEY` is set.** With that key set, it signs the tokens as in 3.8, and they keep working while it stays the same. Without it, a server that the node it talks to doesn't know yet gets HTTP 401 on downloads until replication brings it there.
* **`REPLICATION_SHARED_KEY` must be at least 16 bytes.** A node with a shorter key doesn't start. Set a new key of 16 bytes or longer, the same on every node.
* **If the nginx cache directory, `/var/lib/eportal/cache` by default, is a symbolic link, ePortal replaces it with a directory** and logs a warning. The files where the link pointed stay there: delete them yourself.
* **More servers can show Patching failed.** A server whose last automatic update failed now shows Patching failed, even with patches loaded.
* **Strong session protection now covers refreshed sessions.** If your users' IP address or browser changes during a session, as behind a rotating-IP NAT, VPN or proxy pool, set `AUTH_SESSION_PROTECTION_STRONG = False`.
* **The upgrade removes the users of business units deleted before 4.0, with their API keys.** It logs how many it removed.
* **The public API answers invalid input and unknown parameters with HTTP 400.** See the [ePortal API](/eportal-api/) for each endpoint.

### Replicated SQLite clusters

**A 3.8 node and a 4.0 node exchange nothing until both run 4.0, and then they catch up.** Until then, `kc.eportal replication --status` on a 4.0 node whose leader still runs 3.8 shows replication from it as stopped.

* Upgrade every node in the same window, node by node: for example within one day, and never more than 7 days apart. By default a node keeps its changes for the others for 7 days only (`REPLICATION_CLEAN_AGE`), and a node left behind longer must be set up again.
* Change no settings, users or tags until every node runs 4.0 and `kc.eportal replication --short-status` is ok on every node.
* **From then on, each setting stored in the database reaches every node, secrets and the signing key included.** They travel in plain text unless every node sets the same `SETTINGS_ENCRYPTION_KEY`. See [Settings on a replicated SQLite cluster](#settings-on-a-replicated-sqlite-cluster).

### Package installs

* **`/etc/eportal/config` becomes root's, mode `0640`, in the service's group.** A script that reads it as another user gets Permission denied. See [Config file permissions](#config-file-permissions).
* **On RHEL-based distros, the code in `/usr/share/kcare-eportal` now belongs to root.** An install that still keeps its data there, from before 2.6, stays as it is, and the upgrade warns about it.
* **ePortal no longer reads files in `/usr/share/kcare-eportal/environment/`.** Move a setting kept there to `/etc/eportal/config`, and an environment variable to `/etc/eportal/service.env`. See [Custom environment variables](#custom-environment-variables).

### Docker

* **`/etc/nginx/conf.d` in the image is root's.** Mount any file you add there instead of writing it into the container.
* **Start the container with `--sysctl net.unix.max_dgram_qlen=512` when it is not on the host network.** A 4.0 start with a shorter queue logs a warning. See [The check-in socket's queue](#the-check-in-sockets-queue).
* **The start removes the world's write bit from the data directories** that earlier images made world-writable. See [Image upgrade and downgrade](#image-upgrade-and-downgrade).

## Settings

**A setting changed on the Configuration page, with `kc.eportal settings` or through the API is stored in ePortal's database, and applies on every node.** That holds on SQLite and on PostgreSQL. A stored value overrides what the nodes' configuration files set. A setting nobody stored comes from each node's own files, as before.

Each setting takes the first value it finds, in this order:

1. **Stored in the database:** set on the Configuration page, with `kc.eportal settings`, through the [settings API](/eportal-api/#list-settings), or on the Patch Source and LDAP pages. It applies on every node.
2. **This node's files and variables.** They are read when the service starts, and apply on this node only. Where both set a setting, `/etc/eportal/config` wins:
   * `/etc/eportal/config`;
   * in a container, an `EPORTAL_<NAME>` variable, or a secret file named in `EPORTAL_<NAME>_FILE`, such as a Docker secret under `/run/secrets/`. See [Secrets](#secrets).
3. **The `config.json` that ePortal 3.x saved on this node,** which holds its patch source and LDAP settings.
4. **The default.**

**Settings a node needs before its database opens, or that describe the node, are kept in files only.** Examples are `DATABASE_URI`, `BUNITS`, `NODE_URL`, `REPLICATION_SHARED_KEY` and `SETTINGS_ENCRYPTION_KEY`. Nothing can store them, so they never travel between nodes.

**Some settings take effect only after the ePortal service restarts.** Their help text says "Applies after a restart". `kc.eportal settings set` names each one it stores, and the Configuration page marks it with a warning sign until each node has restarted.

### Configuration page

**Configure › System › Configuration lists every setting with its value, where it comes from, and when it was changed.** It is open to users with the `admin` role outside any business unit.

![Configuration page with filters and collapsed sections, and the Interface section open: each setting's value, its source such as Default or Set by UI: admin, and its change date](/images/eportal-configuration.webp)

* **Source** says where the value comes from. A stored value shows **Set by UI**, **CLI** or **API**, with the user. A value from a file or variable on this node shows **From** and its name. A setting set nowhere shows **Default**.
* **The "?" beside a setting** says what its value means: its unit, what 0 or empty does, any security effect.
* **Save** asks you to confirm the settings it changes, and names those that take effect after a restart. Saving a setting a file sets on this node asks you to confirm that the stored value overrides the file.
* **Settings kept in files only** are hidden until you turn on **Show settings kept in files only**. The page can't change them.
* **The patch source and LDAP** are shown here, and changed on their own pages.
* **A secret's value is masked.**

### `kc.eportal settings`

**`kc.eportal settings` shows and changes the settings from the command line.** On a container, run it with `docker exec <container-id> kc.eportal settings ...`.

| Command | What it does |
|---|---|
| `kc.eportal settings list` | Shows every setting, its value and where it comes from. A secret is masked. |
| `kc.eportal settings get <NAME>...` | Shows the settings named. |
| `kc.eportal settings set <NAME> <VALUE>...` | Stores the values in one save. A value is JSON or plain text. `-` reads the value from stdin, which keeps a secret out of `ps` and the shell history. |
| `kc.eportal settings unset <NAME>...` | Deletes the stored values, so each node reads its own files again. |
| `kc.eportal settings import [--dry-run]` | Stores what this node's files set, as [Store file settings in the database](#store-file-settings-in-the-database) says. |
| `kc.eportal settings genkey` | Prints a new key for `SETTINGS_ENCRYPTION_KEY`. It stores nothing. |
| `kc.eportal settings drop-unreadable [--yes]` | Lists the stored secrets this node's settings key can't decrypt. `--yes` deletes them. See [Settings encryption key](#settings-encryption-key). |

For example, to mark a server silent after 14 days without a check-in on every node:

```text
# kc.eportal settings set SERVER_SILENT_AFTER_DAYS 14
```

A patch source, LDAP, OIDC or WebSEAL setting is saved with the rest of its group, so `unset` of one returns the whole group to the files. `kc.eportal config --print <NAME>` still prints one value, a secret masked unless you add `--reveal`.

### Store file settings in the database

**`kc.eportal settings import` stores, in one save, the values this node's files set that the database can hold and doesn't hold yet.** Run it with `--dry-run` first: it lists each value and where it is set, and stores nothing.

```text
# kc.eportal settings import --dry-run
# kc.eportal settings import
```

* **On a cluster, run it on one node.** What it stores applies on every node. It reads only this node's files, `EPORTAL_*` variables and the `config.json` that earlier versions wrote.
* **It edits no file.** It names each file value that a stored value now overrides. Remove each from its file.
* **It leaves the settings kept in files only**, and names each with the reason.
* **Importing a setting that applies after a restart marks the service restart pending**, though the value doesn't change.

### Settings on a replicated SQLite cluster

**On a replicated SQLite cluster, each stored setting reaches every node at its next replication pass, secrets included.** Two saves of one setting that cross settle on the later one on every node. Configuration files and `EPORTAL_*` variables are never replicated.

* **Secret settings and the [signing key](#signing-key) travel as the database stores them.** Without `SETTINGS_ENCRYPTION_KEY` that is plain text, and each node's replication log keeps them in plain text until it removes the entry: after `REPLICATION_CLEAN_AGE`, 7 days by default. Secret settings include the patch source password, the LDAP settings, the OIDC client secret, and any URL setting, as a URL may carry a password.
* **Use HTTPS between the nodes:** `https://` in `NODE_URL` and `LEADER_URL`, with `REPLICATION_CHECK_CERT` left on.
* **Set the same `SETTINGS_ENCRYPTION_KEY` on every node, or on none.** With the key, secrets are stored and sent encrypted. A node whose key differs from the sender's stops its replication at the first secret, until the keys match.
* **Values from 3.x stay on their node until they are stored.** ePortal 3.x kept the patch source and LDAP settings in each node's own `config.json`. Once one node saves them, on their page or with `kc.eportal settings import`, its values apply on every node.

### Settings encryption key

**`SETTINGS_ENCRYPTION_KEY` encrypts the secret settings and the signing key that ePortal stores in its database.** It is optional, and ePortal never generates it. Without it, they are stored in plain text.

To set it:

1. On a cluster, upgrade every node to 4.0 first. A 3.8 node can't read an encrypted value.
2. Print a key once, and keep a copy apart from the database and its backups:

   ```text
   # kc.eportal settings genkey
   ```

3. Set the same key on every node, in `/etc/eportal/config`:

   ```text
   SETTINGS_ENCRYPTION_KEY = '<key>'
   ```

   In a container, set `EPORTAL_SETTINGS_ENCRYPTION_KEY`, or name a mounted file in `EPORTAL_SETTINGS_ENCRYPTION_KEY_FILE`, as [Secrets](#secrets) shows.
4. Restart each node. The first start with the key encrypts the secrets already stored.
   * **On PostgreSQL,** restart the nodes one after another, without a pause. A node not restarted yet can't read the encrypted signing key, so its sessions, CSRF tokens and agent tokens fail.
   * **On a replicated SQLite cluster,** first wait until `kc.eportal replication --short-status` is ok on every node. Change no secret setting, and rotate no signing key, until every node runs with the key.
   * **On SQLite, that first start rewrites the database file** (`VACUUM`), so it keeps no earlier plain value. It needs the file's size again in free disk and in free memory, and takes longer.

**Copies taken before the key hold the secrets in plain text:** backups, dumps and volume snapshots, and on PostgreSQL its WAL and old row versions. Once every node runs with the key, rotate the [signing key](#signing-key), change the patch source password, the OIDC client secret and the LDAP credentials where they are issued, and save the new values.

**A node whose key doesn't match the database's refuses to start, and names the database's key.** Set the right key on that node. The database keeps a fingerprint of the key, never the key.

**A `kc.eportal backup` archive holds the key when `/etc/eportal/config` sets it.** Anyone with the archive can then read the stored secrets: keep it as safe as the secrets. A container's key comes from a variable or a mounted file, which no archive holds: keep it separately for a restore.

#### Change or recover the key

**ePortal 4.0 can't change the key in place: the values encrypted with the old key are lost, and you enter them again.** A command that changes the key and keeps the values is planned for ePortal 4.1. The same steps recover from a lost key. To change it, or to recover:

1. For a planned change, note each secret setting's value first, on a node that still has the key: `kc.eportal config --print <NAME> --reveal`. `kc.eportal settings list` masks them.
2. Stop the service, and set the new key.
3. Run `kc.eportal settings drop-unreadable` to list the settings the key can't decrypt, then `kc.eportal settings drop-unreadable --yes` to delete them.
   * **On PostgreSQL,** run it once: it deletes them for every node, so set the new key on every node first.
   * **On a replicated SQLite cluster,** run it on every node, as it acts on this node only.
4. Start the service, and enter the deleted settings again. The start generates a new signing key, so everyone signs in again.

### All settings

**Every setting ePortal reads, with its default and the first ePortal release that has it.** Set one in `/etc/eportal/config`, in the UI or with `kc.eportal settings`, as [Settings](#settings) describes, or in a container with a variable named `EPORTAL_` and the setting's name. Before 3.8-1, ePortal kept the LDAP page's values in `config.json`.

| Setting | Description | Default | Added in |
|---|---|---|---|
| `ALLOWED_HOSTS` | Comma-separated host names the UI answers, with no port: the image's nginx passes the host alone, whatever port is published. Any other gets a 400. | unset (any host) | 1.44-1 |
| `API_AUTH_HEADER` | Header carrying a public-API key. | X-Api-Key | 2.14-1 |
| `AUTH_BASIC_AUTH_ALLOWED` | Sign a user in from HTTP Basic credentials (`curl -u`). `false` leaves the login form, LDAP, SSO, WebSEAL and API keys, and agents and replication peers still pass. | True | 4.0-1 |
| `AUTH_PASSWORD_MIN_LENGTH` | Shortest password a local user may set. | 10 | 1.29-1 |
| `AUTH_REFRESH_SESSION` | Expire a session after AUTH_SESSION_LIFETIME of inactivity rather than that long after login. | False | 1.29-1 |
| `AUTH_RESTRICTED_ARCHIVES` | Require a credential to download a patchset archive from /patch-download/ (prefer an X-Api-Key for automated callers: basic auth also opens a session, which is audited and replicated per request). | True | 3.3-1 |
| `AUTH_RESTRICTED_INDEX` | Require a login for the patch index pages. | True | 1.39-1 |
| `AUTH_SESSION_LIFETIME` | Seconds an admin UI session lasts (31 days if unset): with AUTH_REFRESH_SESSION on, each request renews it. Off, it counts from the session's last change, such as sign-in, and also ends when the browser closes. | unset | 1.29-1 |
| `AUTH_SESSION_PROTECTION_STRONG` | Log a session out when the client IP or User-Agent changes, whatever AUTH_REFRESH_SESSION is. Relax it only for admins behind a VPN/NAT that rotates their source IP. Otherwise a stolen session cookie works from anywhere. | True | 3.6-1 |
| `AUTO_UPDATE_PERIOD` | Seconds between automatic updates from the patch source. 0 turns them off. | 10 min | 1.9-1 |
| `BUNITS` | Enable business units feature (multi tenancy). | False | 2.7-1 |
| `BUNITS_LOGIN_SELECTOR` | Allows to select business unit when logging in. | False | 2.8-1 |
| `CACHE_MODE` | Pass patch request directly to patchserver without preliminary downloading patchsets. | on for PostgreSQL, else off | 1.30-2 |
| `CA_BUNDLE` | CA file verifying every outgoing TLS connection (mount it in). | the system bundle | 1.11-1 |
| `CHECKIN_QUEUE_TIMEOUT` | Seconds a check-in batch waits before it is written. Raised toward minutes, it eats into the check-in report's fixed 5-minute late-commit window (`CHECKIN_LATE_COMMIT_WINDOW`), and a batch written later than that is left out of the report. | 5 | 2.9-1 |
| `CLEAN_INACTIVE_SERVERS_AFTER_DAYS` | Days without a check-in after which the inactive-server cleanup and `kc.eportal server clean --inactive` delete a server, 1 to 365. Independent of `SERVER_SILENT_AFTER_DAYS`. | 30 | 4.0-1 |
| `CLEAN_INACTIVE_SERVERS_INCLUDE_NEVER_CHECKED_IN` | Let the inactive-server cleanup delete a server that never checked in too. | False | 3.0-1 |
| `CLEAN_INACTIVE_SERVERS_PERIOD` | Seconds between inactive-server cleanups. Unset never runs it. | unset | 1.37-1 |
| `CLIENT_CERTIFICATE` | Client certificate (PEM, mount it in) sent to the patch source and patchserver in place of basic auth. | unset | 1.13-1 |
| `COUNT_CHECKIN_PROCESSING` | Log a running count of the check-ins received. | True | 1.44-1 |
| `DATABASE_CA_BUNDLE` | PostgreSQL only: CA file verifying the server's certificate (a URI naming no `sslmode` connects with `verify-full`). | the system bundle | 3.8-1 |
| `DATABASE_CONNECT_TIMEOUT` | PostgreSQL only: seconds to reach the server. | 10 | 3.8-1 |
| `DATABASE_POOL_MAX_OVERFLOW` | PostgreSQL only: connections a process may open past the pool in a burst. | 0 | 3.8-1 |
| `DATABASE_POOL_SIZE` | PostgreSQL only: connections a process keeps per database. | 5 | 3.8-1 |
| `DATABASE_POOL_TIMEOUT` | PostgreSQL only: seconds a thread waits for a connection at the cap before failing. | 10 | 3.8-1 |
| `DATABASE_URI` | The main database, e.g. `postgresql://<user>:<password>@<host>:5432/<database>`. In a container, keep one holding a password out of `docker inspect`, as [Secrets](#secrets) shows. | a SQLite file in the data dir | 1.6-1 |
| `DEFAULT_FS_OWNER` | Package installs: the user, or `user:group`, that `kc.eportal sync-nginx-conf` gives the data and patch directories to. Empty changes no owner. No variable sets it. | empty | 1.36-1 |
| `DEFAULT_NGINX_CACHE_OWNER` | Package installs: the user, or `user:group`, that `kc.eportal sync-nginx-conf` gives nginx's cache directory to. Empty changes no owner. No variable sets it. | empty | 1.37-1 |
| `DOCTOR_REPORTS_DIR` | Where doctor reports wait to be downloaded, in the UI's "generate only" mode. | doctor-reports in the data dir | 3.1-1 |
| `DOCTOR_REPORT_CLEAN_PERIOD` | Seconds between doctor-report cleanups. 0 never runs it. | 1 day | 3.1-1 |
| `DOCTOR_REPORT_RETENTION_PERIOD` | Seconds a doctor report is kept. | 7 days | 3.1-1 |
| `ENABLE_ERROR_REPORTING` | Send application errors to the patchserver. | False | 2.22-1 |
| `HOLD_ON_REQUIRES_FIXUP` | Apply the requires_fixup hold on /latest. Off disables it. | True | 3.1-1 |
| `KILL_DISABLED_KERNELS_FILTER` | Make the per-kernel disabled-patch filter on /latest a no-op, should it ever cost a large fleet. | False | 3.2-1 |
| `LDAP_BIND_TEMPLATE` | The DN a user binds to LDAP as, `%s` standing for the name typed at sign-in, such as `uid=%s,ou=people,dc=example,dc=com`. Set on the LDAP page. | empty | 3.8-1 |
| `LDAP_DEBUG` | Trace LDAP calls in the log. This writes users' sign-in passwords to `docker logs` in clear text: only for debugging, and rotate the passwords used while it was on. | False | 2.22-1 |
| `LDAP_FILTER_TEMPLATE` | An optional search run after the bind, as `base?attributes?scope?filter`, `%s` standing for the name. A user it finds nothing for is refused. Set on the LDAP page. | empty | 3.8-1 |
| `LDAP_URL` | The LDAP server, `ldap://` or `ldaps://`. Empty turns LDAP sign-in off. `ldap://` uses StartTLS unless the URL adds `?tls=0`. Set on the LDAP page. | empty | 3.8-1 |
| `LEADER_URL` | Leader node URL (replication setup). | unset | 1.28-1 |
| `LIMIT_LOCAL_PATCHSETS` | Keep at most N archive-deployed patchsets per feed (negative is an error). | None (all) | 3.5-1 |
| `LIMIT_PATCHSETS` | Fetch only the N newest patchsets the patch source offers a channel. 0 fetches them all. | None (all) | 1.16-1 |
| `LOCAL_RELEASE_FETCH_ATTEMPTS` | Attempts to fetch an archive-deployed release from the node that has it. | 3 | 3.3-1 |
| `LOCAL_RELEASE_FETCH_RETRY_DELAY_SEC` | Seconds between those attempts. | 5 min | 3.3-1 |
| `LOGGING` | A Python logging `dictConfig` that replaces ePortal's own log setup. `LOGGING_LEVEL` is then ignored. | unset | 1.6-1 |
| `LOGGING_LEVEL` | Log level, by name (`debug`, `info`, `warning`...) in any case, or by number. | INFO | 1.6-1 |
| `NODE_URL` | This node URL (replication setup). | unset | 1.28-1 |
| `OIDC_AUTH_URL` | OIDC provider's authorization endpoint. | unset | 1.26-1 |
| `OIDC_CLIENT_ID` | OIDC client id. Set, it turns OIDC sign-in on. | unset | 1.26-1 |
| `OIDC_CLIENT_SECRET` | OIDC client secret. Visible in `docker inspect`, as every secret set through a variable is (below). | unset | 1.26-1 |
| `OIDC_EMAIL_CLAIM` | The OIDC userinfo claim holding the user's identifier: `email`, `upn`, `preferred_username`... | email | 3.0-1 |
| `OIDC_LOGOUT_URL` | OIDC provider's logout endpoint. | unset | 2.4-1 |
| `OIDC_TOKEN_URL` | OIDC provider's token endpoint. | unset | 1.26-1 |
| `OIDC_USERINFO_URL` | OIDC provider's userinfo endpoint. | unset | 1.26-1 |
| `PATCHES_DATA_DATABASE_URI` | The patch-data database. In PostgreSQL mode the same URI as DATABASE_URI, so leave it unset there. | DATABASE_URI when that names PostgreSQL, a SQLite file in the data dir otherwise | 2.7-1 |
| `PATCHSERVER_URL` | The ePortal URL the UI's agent set-up instructions show. Unset, the URL the page was requested on. | unset | 1.42-1 |
| `PATCH_SOURCE_CONNECT_TIMEOUT` | Seconds to connect to the patch source. | 5 | 2.22-3 |
| `PATCH_SOURCE_DISTROS` | The kernel distributions ePortal asks the patch source for. Empty asks for all. Set on the Patch Source page. | empty (all) | 3.8-1 |
| `PATCH_SOURCE_ENABLED` | Fetch patches from the patch source. Set on the Patch Source page. Always on while a config file sets `PATCH_SOURCE_USER`. | False | 3.8-1 |
| `PATCH_SOURCE_PASSWORD` | Patch source password, taken with PATCH_SOURCE_USER. | unset | 1.30-2 |
| `PATCH_SOURCE_READ_TIMEOUT` | Seconds to wait for the patch source to answer. | 30 | 2.22-3 |
| `PATCH_SOURCE_RETRY_COUNT` | Retries of a patch source request after a transient error. | 3 | 2.22-3 |
| `PATCH_SOURCE_URL` | Patch source, taken with PATCH_SOURCE_USER. | https://downloads.kernelcare.com/patch-download/ | 1.30-2 |
| `PATCH_SOURCE_USER` | Patch source user. Set, the whole patch source comes from these settings until a Save on the Patch Source page, even of the distro list alone, stores it in the database. The stored copy then applies over them, so a change to PATCH_SOURCE_PASSWORD has no effect until `kc.eportal settings unset PATCH_SOURCE_USER`. | unset | 1.30-2 |
| `PATCH_STATUS_ENABLED` | Classify each server's Patch Status. Off, no server carries one. | True | 3.0-1 |
| `PATCH_STATUS_LAG_HOURS` | Hours of grace before a server is marked outdated. A fraction such as `0.5` is taken. | 24 | 3.0-1 |
| `PATCH_STATUS_RECONCILE_PERIOD` | Seconds between Patch Status reconciliations. 0 turns them off, leaving Patch Status stale. | 5 min | 3.2-1 |
| `PERMANENT_SESSION_LIFETIME` | Seconds a UI session lasts while `AUTH_SESSION_LIFETIME` is 0 or unset. Applies after a restart. No variable sets it: in a container, use `AUTH_SESSION_LIFETIME`. | 2678400 (31 days) | 1.29-1 |
| `POSTGRES_IDLE_IN_TRANSACTION_TIMEOUT` | PostgreSQL only: seconds a transaction may sit idle between statements. 0 leaves the server's own value. | 60 | 3.8-1 |
| `POSTGRES_STATEMENT_TIMEOUT` | PostgreSQL only: seconds a statement may run, lock waits included. 0 leaves the server's own value. | 60 | 3.8-1 |
| `PROXY` | Proxy connection string for ePortal's outbound requests (patch source, OIDC sign-in, reports, doctor upload, agents' proxied requests). HTTP(S)_PROXY overrides it, and replication never uses it. | unset | 1.9-4 |
| `PUSH_METRICS` | Send StatsD metrics. | False | 1.39-1 |
| `RADAR_PROXY_BASEURL` | TuxCare RADAR URL. | https://radar.tuxcare.com | 2.19-1 |
| `RADAR_PROXY_ENABLE` | Enable TuxCare RADAR proxying. | False | 2.16-1 |
| `REBOOTS_EXTENDED_STATS` | Count every agent reboot, not only an anomalous one. | False | 2.11-1 |
| `REBOOTS_QUEUE_MAX_BATCH_SIZE` | Largest batch of reboot records written at once. | 200 | 2.11-1 |
| `REBOOTS_QUEUE_TIMEOUT` | Seconds a reboot-record batch waits before it is written. | 60 | 2.11-1 |
| `RECONCILE_PATCHES_PERIOD` | Seconds between a follower's reload of its leader's patch deploy status and first-enable dates. | 10 min | 1.45-1 |
| `REDUCED_REPORT` | Do not send detailed stats to patchserver, nor forward agents' /upload/ and /kcarectl-trace requests or their reboot reports. | False | 1.11-1 |
| `REGISTER_RATE_LIMIT_PER_MINUTE` | Sustained requests per minute per client IP on the unauthenticated register and unregister endpoints, with a burst of twice it. 0 or less turns the limit off. | 60 | 3.3-1 |
| `REGISTRATION_TOKEN_INCLUDES_KEY` | Embed the license key in agent registration tokens. | False | 2.9-1 |
| `REGISTRATION_TOKEN_TTL_HOURS` | Hours an agent registration token is valid. A fraction such as `0.5` is taken. | 48 | 3.3-1 |
| `REPLICATE_LOCAL_RELEASES` | Replicate a release deployed here from an archive to the other nodes. Off keeps it on this node. | True | 3.3-1 |
| `REPLICATION_CHECK_CERT` | Whether to check node certificate. | True | 1.34-1 |
| `REPLICATION_CLEAN_AGE` | Replication log retention period in seconds. Check-ins go already after REPLICATION_CLEAN_AGGRESSIVE_AGE. | 7 days | 1.42-1 |
| `REPLICATION_CLEAN_AGGRESSIVE_AGE` | Retention period for aggressive policy. | 1 hour | 1.42-1 |
| `REPLICATION_PROXY` | Proxy connection string for reaching the other nodes. Unset falls back to the http_proxy/https_proxy environment (PROXY is the patch source's route and never applies here). | unset | 3.5-1 |
| `REPLICATION_SHARED_KEY` | Shared secret for replicas (replication setup): the same on every node, and at least 16 bytes, or the node does not start. `python3 -c 'import os; print(os.urandom(30).hex())'` prints one. | unset | 1.28-1 |
| `REPLICATION_STANDBY` | Passive mode for node (only receiving changes). | False | 2.6-1 |
| `RESTORE_REGISTRATIONS_FROM_TOKEN` | Re-register a server unknown here from its check-in's token. | False | 2.9-1 |
| `RESTORE_REGISTRATIONS_MIN_TOKEN_AGE` | Seconds old a token must be before it restores a registration. | 1 hour | 2.9-1 |
| `SEND_CHECKIN_PERIOD` | Servers check-ins report period in seconds. | 1 day | 2.17-1 |
| `SEND_CHECKIN_PLAINTEXT` | Send raw server_id / remote_ip / node in check-in reports instead of hashing them. | False | 3.3-1 |
| `SERVER_SILENT_AFTER_DAYS` | Days without a check-in that make a server silent on the servers list, the server's page, Fleet Health, Distribution and the patchset lists, 1 to 365. | 30 | 4.0-1 |
| `SERVER_STATS_PERIOD` | Seconds between usage statistics reports to the patch source. 0 sends none. | 1 day | 1.7-8 |
| `SESSION_COOKIE_SAMESITE` | The session cookie's SameSite attribute: `Strict`, `Lax` or `None`. `Strict` is relaxed to `Lax` while `OIDC_CLIENT_ID` is set. Applies after a restart. No variable sets it. | Strict | 1.29-1 |
| `SETTINGS_ENCRYPTION_KEY` | The key the stored settings' secrets are encrypted with: `kc.eportal settings genkey` prints one. The same on every node, and back it up apart from the database, as they cannot be read without it. Kept in files only: see [Settings encryption key](#settings-encryption-key). | unset: stored in plain text | 4.0-1 |
| `SQLITE_DISABLE_FK` | Stop enforcing the declared foreign keys on SQLite (only the patch-data database declares any). Their checks and cascades stop. It is meant for getting a node working again when enforcement refuses its writes. | False | 3.7-1 |
| `UI_DEBUG` | Make the patch source URL and login editable and write its password into the page source (masked on screen). Off by default, and dangerous to turn on. | False | 1.44-1 |
| `USE_BROWSER_TIMEZONE_FOR_UI` | Render admin UI timestamps in the browser's timezone, not UTC. CSV and JSON downloads stay in UTC. Applies after a restart. | False | 3.5-1 |
| `USE_CERTIFI` | Verify TLS with certifi's bundle rather than the system's. | False | 1.11-1 |
| `USE_SERVER_TIMEZONE_FOR_API` | Return public-API datetimes in the server's timezone, not UTC. | False | 3.5-1 |
| `WEBSEAL_AUTH` | Sign users in from the WebSEAL header, creating a user new here. The header is trusted as-is, with no signature check, so turn it on only where WebSEAL is the sole route to ePortal. | False | 1.36-1 |
| `WEBSEAL_AUTH_DEFAULT_ROLE` | Role given a user WebSEAL signs in for the first time. | readonly | 1.36-1 |
| `WEBSEAL_AUTH_HEADER` | Header WebSEAL passes the user's token in. | unset | 1.36-1 |
| `WTF_CSRF_ENABLED` | Check CSRF tokens on form posts. On by default, and dangerous to turn off: another site could then post forms as a signed-in admin. | True | 2.13-1 |
| `WTF_CSRF_SSL_STRICT` | Over HTTPS, also require a matching Referer on form posts. | False | 2.13-1 |

## Signing key

**ePortal signs admin sessions, CSRF tokens and agent registration tokens with a key it generates at its first start and keeps in its database.** It is not a patch-signing key: it never signs or checks a patch. You set no key, and a `SECRET_KEY` is ignored, as [Upgrading to 4.0](#upgrading-to-40) says.

* **Every node of one PostgreSQL database signs with the same key.** On a replicated SQLite cluster the nodes share one key too, which travels with the stored settings. Once each node has had a full sync, a session from one node works on every node.
* **While `REPLICATION_SHARED_KEY` is set, it signs the agent registration tokens** instead of the signing key.
* **Every copy of the main database holds the key:** a `kc.eportal backup` archive, a `backup-db` copy, and a PostgreSQL dump or snapshot. Protect each copy as you protect the secrets in it. An export file holds no signing key, as [Export and import](#export-and-import) says.

**If a copy of the main database may have reached someone it should not, replace the key.** Whoever holds it can sign a session as any admin. Run, on any node:

```text
# kc.eportal signing-key rotate
```

In a container, run `docker exec <container-id> kc.eportal signing-key rotate`.

* **Everyone signs in again**, and a form left open in a browser is refused until the page reloads.
* **Agent registration tokens the old key signed stop working.** None does while `REPLICATION_SHARED_KEY` is set.
* **Every node takes the new key:** on PostgreSQL within a second, and on a replicated SQLite cluster at each node's next replication pass.
* **The audit log records it** as "Replaced the signing key", with the user who ran it.

**Restoring a backup, dump or snapshot brings back the key it holds.** If the key was replaced after that copy was taken, sessions and agent registration tokens signed with the newer key stop working, and the old key signs again. Rotate the key after such a restore.

## Allowed hosts

We must declare the list of allowed hosts in the configuration for security reasons. It help to avoid HTTP Host header attacks. According to your installation, you need to add this parameter into [ePortal config file](#config-files):

```text
ALLOWED_HOSTS = ['node1-yourdomain.example.com', 'node2-yourdomain.example.com']
```

Instead of an example, use the DNS name(s) of your ePortal server installation. Default value is `[]`.

## Cache mode

Cache mode allows to greatly reduce disk usage requirements and speed up initial downloading step.

In cache mode ePortal downloads only lightweight meta information about patchsets and proxies patch requests from KernelCare agent to the patch server (Patch Source). Downloaded patch binaries are cached for 2 weeks and accessible for following requests directly from ePortal and doesn't consume public internet bandwidth.

![ePortal in cache mode: the task scheduler stores only the latest patch info in the patches database, and the proxy forwarder gets patches from patches.kernelcare.com and the agent from repo.cloudlinux.com on request](/images/eportal-cache-mode.svg)

### Enable cache mode

1. add the following setting into the [ePortal config file](#config-files):

```text
CACHE_MODE = True
```

2. restart ePortal:

```text
# systemctl restart eportal
```

For existing installations you have to refetch meta info for existing patchsets:

```text
# kcare/kc.eportal cache-mode --fetch-meta
```

### Disable cache mode

1. remove or comment the line below in the [ePortal config file](#config-files):

```text
CACHE_MODE = True
```

2. download missing patchests:

```text
# kcare/kc.eportal kcare download-missing
```

3. restart ePortal:

```text
# systemctl restart eportal
```

## Proxy configuration

ePortal can fetch packages and patches via a customer's proxy server.

![ePortal behind a customer's proxy server: the proxy forwarder and task scheduler reach repo.cloudlinux.com and patches.kernelcare.com through the proxy server](/images/eportal-with-proxy.svg)

On the ePortal machine, you should define the same proxy settings as you use on the command line.

To do so, add `PROXY = 'http://example.com:3128'` into the [ePortal config file](#config-files):

```text
# echo "PROXY = 'http://example.com:3128'" >> /etc/eportal/config
```

ePortal also supports a SOCKS5 proxy via `socks5://` proxy scheme:

```text
# echo "PROXY = 'socks5://example.com:1080'" >> /etc/eportal/config
```

Restart ePortal (see the [Stopping & Starting](#stopping-starting) section, choose a corresponding OS).

### URLs to allow

If ePortal is deployed behind a proxy or a restrictive firewall, allow outbound **HTTPS (TCP 443)** to the following hosts:

| URL                                   | Purpose                                                                                                                                    | Required                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `https://downloads.kernelcare.com`    | Patch source: downloads patchsets and update metadata, and sends usage statistics and error reports. Authenticated with your patch-source credentials. | Yes                                                  |
| `https://repo.cloudlinux.com`         | TuxCare package repository. Hosts the `kcare-eportal` package and the KernelCare agent installer/packages that ePortal proxies to client servers. | Yes                                                  |
| `https://patches.kernelcare.com`      | Patch server: ePortal proxies patch-server requests and agent doctor-report uploads here.                                                  | Yes                                                  |
| `https://radar.tuxcare.com`           | TuxCare RADAR (default endpoint; configurable via `RADAR_PROXY_BASEURL`).                                                                   | When RADAR proxying is enabled (`RADAR_PROXY_ENABLE`) |
| `https://repo.eportal.kernelcare.com` | Legacy ePortal package repository (older EL7 installations); also used by the `kc.eportal doctor` connectivity check.                       | Optional                                             |

The `downloads.kernelcare.com` and `radar.tuxcare.com` addresses are defaults. If you point ePortal at a different patch source (`PATCH_SOURCE_URL`) or RADAR endpoint (`RADAR_PROXY_BASEURL`), allow your configured URL instead.

Installing ePortal's OS dependencies (for example, the Nginx web server) may additionally require access to your distribution's package repositories and the [official Nginx repository](https://nginx.org/) (HTTPS, TCP 443).

## Auth configuration

| Setting | Description |
|---|---|
| `AUTH_RESTRICTED_INDEX`    | Allow access to the index page only for registered users |
| `AUTH_PASSWORD_MIN_LENGTH` | The fewest characters a local user's password may have, default 10 |
| `AUTH_SESSION_LIFETIME`    | Seconds a session lasts, 31 days if unset. With `AUTH_REFRESH_SESSION` off, a session also ends when the browser closes. Applies after a restart. |
| `AUTH_REFRESH_SESSION`     | If `False` (default), expires session after lifetime seconds after login. If `True`, expires session after lifetime seconds of inactivity. |
| `AUTH_BASIC_AUTH_ALLOWED`  | Sign users in from HTTP Basic credentials, default `True`. See [All settings](#all-settings). |

Set them on the Configuration page, with `kc.eportal settings`, or in the [ePortal config file](#config-files), as [Settings](#settings) says.

### Turn off HTTP Basic sign-in

**With `AUTH_BASIC_AUTH_ALLOWED` off, ePortal refuses a user's name and password sent as HTTP Basic credentials, in the admin UI and in the API.** The admin UI redirects such a request to the login page, and the API answers `401`. Use it on a site whose policy forbids HTTP Basic authentication. The setting is on by default. To change it, open the **Configure › System › Configuration** page and find it under **Sign-in**.

These callers still sign in with HTTP Basic sign-in off:

| Caller | Credential | Where |
|---|---|---|
| A user in a browser | the login form, LDAP, SSO (OIDC) or WebSEAL | the admin UI and the API |
| A script | an [API key](#api-keys-management) | the API |
| A KernelCare agent | its server ID | the patch downloads |
| Another ePortal node | the replication shared key | replication |

Before you turn it off, move scripts that send a name and password to API keys, as described in [Signing in](/eportal-api/#signing-in) on the API page. A session that a Basic sign-in opened earlier lasts until it expires.

## Managing Users

**Configure › Access › Users lists the global users: the ones who sign in outside any business unit.** Each has a role, Administrator or Viewer, which the **Read-only access** box on the user's form sets.

* **Administrator** can do everything.
* **Viewer**, with **Read-only access** ticked, sees patchsets, feeds, keys and servers but changes none of them, and can't open the User Log. A viewer can still create and delete their own API keys.

Deleting a user deletes their [API keys](#api-keys-management) too, and the confirmation counts them. The users of a business unit have a page of their own, see [Unit users](#unit-users).

You can also manage the global users with the `kc.eportal user` utility:

```text
usage: kc.eportal user [-h] [-a] [-c] [-d] [-p PASSWORD] [-r {admin,readonly}] [--note NOTE] [user]

list available users by default

positional arguments:
  user                  user name

optional arguments:
  -h, --help            show this help message and exit
  -a                    action: add new user
  -c                    action: change user
  -d                    action: delete user (also deletes their API keys)
  -p PASSWORD, --password PASSWORD
                        password; '-' reads it from stdin, off the command line
  -r {admin,readonly}, --role {admin,readonly}
                        role
  --note NOTE           description
```

**Pass the password as `-p -`, so `kc.eportal` reads it from stdin.** It then stays out of `ps` and the shell history. At a terminal, type it at the prompt, which doesn't echo it. In a script, pipe it in as one line, for example `printf '%s\n' "$ADMIN_PASSWORD" | kc.eportal user -a -p - admin`.

To add a user:

```text
# kc.eportal user -a -p - admin
```

To change user's password:

```text
# kc.eportal user -c -p - admin
```

Set user as read-only:

```text
# kc.eportal user -c -r readonly admin
```

## Business units

**Business units split one ePortal between teams: each unit has its own keys, feeds, servers, users and API keys, and sees only its own.** They are off by default. To turn them on, set `BUNITS = True` in `/etc/eportal/config`, or `EPORTAL_BUNITS=True` in a container, and restart ePortal. It is a file-only setting, see [Settings](#settings).

**Each unit has its own URL, which its users sign in at and its API answers on.** For a unit named `research`, the sign-in page is `/research/admin/login` and the API is `/research/admin/api`. With `BUNITS_LOGIN_SELECTOR` on, the main sign-in page also offers a **Business Unit** selector. For how the API picks a unit, see [Business units in the API](/eportal-api/#business-units).

### Units

**Configure › Access › Units lists the units, with each one's sign-in and API URL.** It shows to an administrator outside any unit.

![Units list with seven units, each with its name, title, login URL and API URL, and edit and delete icons, under the Delete All, Create Unit, Export CSV and Show Filters buttons](/images/eportal-units.webp)

To add a unit, click **Create Unit**.

* **Name:** the unit's part of its URLs, up to 64 letters, digits, `_` and `-`. `_`, `csv` and `new` are reserved. The name can't be changed later.
* **Title:** the name people read. It shows in brackets in the page header and the browser tab, and on the sign-in selector.

**A unit with keys can't be deleted.** ePortal answers, for example, `Unit "research" still has 12 keys, so it cannot be deleted. Delete its keys first.` To delete a key and its servers, see [Deleting a key](#deleting-a-key).

**Deleting a unit also deletes its feeds, its users and their API keys.** The confirmation counts each, for example: "Its 3 feeds, including its main feed, will be deleted too. Its 1 user will be deleted too. Its users' 1 API key will be deleted too."

Inside a unit, a Unit Administrator finds the unit under Configure › Access › Unit, and can change its title only.

### Unit users

**Configure › Access › Unit Users lists the users of every unit, and each user belongs to one unit.** It shows to an administrator outside any unit. Inside a unit, a Unit Administrator manages that unit's users under Configure › Access › Users.

A unit user's role sets what they can do in their unit:

* **Unit Administrator** manages the unit's users, feeds, keys and servers, deploys patchsets and reads the unit's User Log.
* **Unit Patch Manager** deploys patchsets and manages keys and servers.
* **Viewer** only looks, and manages their own API keys.
* **Inactive** has no access.

The unit is set when you create the user and can't be changed later. A global user and a unit user can have the same name: they are different accounts.

## Authentication using LDAP

ePortal supports LDAP authentication via bind operation. Every user should have a DN with an ability to perform bind request. ePortal doesn't sync users so you don't need to set special DN/password to access LDAP server.

### Configuration

To configure LDAP, open Configure › Access › LDAP.

#### URL

Specifies host, port, and protocol of the LDAP server to connect to.

Format: `<scheme>://<host>[:port][?params]`

* **scheme**:
  * `ldap`: a verified encrypted TLS connection, you can specify `tls=0` to use an insecure connection;
  * `ldaps`: an SSL connection;
* **host**: hostname or ip of your LDAP server;
* **port**: custom port, by default 389 for `ldap` and 636 for `ldaps` scheme;
* **params**:
  * `strict_check=0`: enable/disable strict SSL certificate verification (enabled by default);
  * `tls=0`: enable/disable TLS handshake on connect (enabled by default);
  * `timeout=30`: LDAP server connection timeout (in seconds, 5 by default).

For example:

* `ldap://ldap.forumsys.com?tls=0&timeout=30`: use insecure connection with 30s connection timeout.

#### Connection String (DN template)

Connection string is a DN template used in LDAP bind operation. All `%s` template placeholders will be replaced with the username from the login form. For example: `uid=%s,dc=example,dc=com`

Some LDAP implementations support additional templates for bind requests:

* Active Directory accepts the `%s@example.com` template;
* `cn=%s,dc=example,dc=com` or `email=%s,dc=example,dc=com` can be also valid.

#### Filter

Filter is an optional setting which specifies parameters for an additional LDAP search request to limit users who have access to ePortal. Usually it is a check of a group a user belongs to. If the search returns a non-empty result the user will be considered authenticated.

Format: `<base>??<scope>?<filter>`, is a part of [The LDAP URL Format RFC](https://tools.ietf.org/html/rfc2255)

* **base**: a search base, a root node to perform search from;
* **scope**: a search scope;
  * `base`: search only for base (default);
  * `one`: search for direct ascendants only (one level deep from base);
  * `sub`: search in whole tree;
* **filter**: search filter to apply.

For example: `dc=example,dc=com??one?(&(ou=mathematicians)(uniqueMember=uid=%s,dc=example,dc=com))`

:::tip Note
You can use a `%s` placeholder in the `Filter` setting as well. It will be replaced with the username from the login form.
:::

### Login process

When a user logs in to ePortal, ePortal checks the user credentials in the local database at first. If the credentials are found, the user will be authenticated, and only if the user credentials are not found, ePortal redirects to LDAP.

When you log in to ePortal with your LDAP credentials for the first time, ePortal creates a read-only user with your LDAP username and the description `LDAP`. It shows under Configure › Access › Users.

![Users list with the local admin user, whose role is Admin, and the LDAP users gauss and tesla, each with the description LDAP and the role Read-only](/images/eportal-ldap-users.webp)

:::tip Note
All fresh LDAP users have read-only permissions. To give a user admin rights, open the user under Configure › Access › Users and clear **Read-only access**.
:::

### Basic setup example

The following examples are based on the public test LDAP server [ldap.forumsys.com](https://www.forumsys.com/tutorials/integration-how-to/ldap/online-ldap-test-server/)

Here is a list of our users:

```text
~$ ldapsearch -H ldap://ldap.forumsys.com -LLL -x -b 'dc=example,dc=com' '(objectClass=person)' dn
dn: uid=tesla,dc=example,dc=com
dn: uid=gauss,dc=example,dc=com
...
```

Basic setup only checks if the provided username/password can bind to your directory service. Note: all fresh users have read-only permission so you can safely allow them to login into eportal and set correct permissions individually.

For a basic setup you should fill `Url` and  `Connection string` settings:

|Setting|Value|
|-|-|
|URL|ldap://ldap.forumsys.com?tls=0|
|Connection string|uid=%s,dc=example,dc=com|

After that you can login using `gauss:password` or `tesla:password` credentials.

### Filter setup example

Filter allows you to limit a set of users permitted to login into ePortal, for example users belonging to the `mathematicians` group.

Here are our example groups:

```text
~$ ldapsearch -H ldap://ldap.forumsys.com -LLL -x -b 'dc=example,dc=com' '(objectClass=groupOfUniqueNames)' dn
dn: ou=mathematicians,dc=example,dc=com
dn: ou=scientists,dc=example,dc=com
...
```

And `mathematicians` group attributes:

```text
~$ ldapsearch -H ldap://ldap.forumsys.com -LLL -x -b 'dc=example,dc=com' '(ou=mathematicians)'
dn: ou=mathematicians,dc=example,dc=com
uniqueMember: uid=euclid,dc=example,dc=com
uniqueMember: uid=riemann,dc=example,dc=com
uniqueMember: uid=euler,dc=example,dc=com
uniqueMember: uid=gauss,dc=example,dc=com
uniqueMember: uid=test,dc=example,dc=com
ou: mathematicians
cn: Mathematicians
objectClass: groupOfUniqueNames
objectClass: top
```

ePortal LDAP settings to limit allowed users:

|Setting|Value|
|-|-|
|URL|ldap://ldap.forumsys.com?tls=0|
|Filter|dc=example,dc=com??one?(&(ou=mathematicians)(uniqueMember=uid=%s,dc=example,dc=com))|
|Connection string|uid=%s,dc=example,dc=com|

The filter idea is to find the `mathematicians` group which has an attribute `uniqueMember` equal to DN of our user who tries to login. After that you can login using `gauss:password` but not `tesla:password` credentials.

## Accessing ePortal

To access KernelCare.eportal management console, connect to **http://YOUR_IP/admin** and enter your login & password.

![ePortal 4.0 sign-in page with the KernelCare logo, a Business Unit selector, Username and Password fields, and a Sign In button](/images/eportal-login.webp)

The Business Unit selector shows only when business units and `BUNITS_LOGIN_SELECTOR` are on.

You can manage your login information using the [kc.eportal tool](#managing-users)

## Navigating ePortal

**The navigation bar holds three menus: Monitor, Operate and Configure.** After you sign in, ePortal opens Monitor › [Fleet Health](#fleet-health).

| Menu | Pages |
|---|---|
| Monitor | [Fleet Health](#fleet-health), [Servers](#managing-servers), [Distribution](#distribution) |
| Operate | User Log, [Kernel patchsets](#patchset-deployment), [Userland patchsets](#libcare-patchset-deployment) |
| Configure › Fleet | [Feeds](#feed-management), [Keys](#managing-keys), [Server Tags](#managing-server-tags) |
| Configure › Access | [Users](#managing-users), [Unit Users](#unit-users), [Units](#business-units), [LDAP](#authentication-using-ldap), [API Keys](#api-keys-management) |
| Configure › System | [Patch Source](#patchset-deployment), [Configuration](#configuration-page), [Cluster](/eportal/postgresql/#the-cluster-page), [Export/Import](#export-and-import), [Send doctor report](#troubleshooting) |

**A menu lists only the pages your role can open.** An administrator outside any business unit sees every page in the table. The other roles see less:

* **A read-only user (Viewer)** sees Monitor, the two patchset lists under Operate, Configure › Fleet, and Users and API Keys under Configure › Access. User Log, LDAP and Configure › System don't show.
* **A Unit Administrator** sees what a read-only user sees, plus User Log, with Configure › Access holding Unit, Users and API Keys.
* **A Unit Patch Manager or a unit Viewer** sees Monitor, the two patchset lists, Configure › Fleet, and API Keys alone under Configure › Access.

Some pages have a rule of their own:

* **LDAP, Patch Source, Configuration, Export/Import and Send doctor report** show only to an administrator.
* **Cluster** shows only to an administrator, and only in [PostgreSQL mode](/eportal/postgresql/).
* **Unit Users and Units** show only when business units are on, and only to an administrator.
* **Inside a business unit,** Configure › Access holds Unit, Users and API Keys, Unit and Users for a Unit Administrator only, and Configure › System doesn't show.

**`TZ:` in the navigation bar names the time zone of every timestamp on the page.** It reads `TZ: UTC` unless `USE_BROWSER_TIMEZONE_FOR_UI` is on. With it on, it names the browser's zone, for example `TZ: Europe/Berlin`, and the page shows times in that zone. See `USE_BROWSER_TIMEZONE_FOR_UI` in [All settings](#all-settings).

**The menu under your user name holds the theme (Light, Dark or System), the Docs page and Log out.** For a unit user, it lists their business units first, each a link to that unit's ePortal.

## PatchSet deployment

**Configure › System › Patch Source connects ePortal to the TuxCare patch source, from which it downloads the latest patchsets.** To get your ePortal access credentials, contact [sales@tuxcare.com](mailto:sales@tuxcare.com).

![Patch Source Settings page with the URL and Login fields, the Reset credentials button, and the distro checkboxes with almalinux9, rhel9 and ubuntu24.04 ticked](/images/eportal-patch-source.webp)

* **URL, Login and Password:** the patch source is `https://downloads.kernelcare.com/patch-download/` unless you use a mirror. Save checks them with the patch source first, and keeps them only if it answers.
* **Reset credentials:** once saved, the URL and login are read-only. To change them, click **Reset credentials**, which clears them and stops the downloads.
* **Download patches only for selected distros:** ePortal downloads kernel patchsets only for the ticked distros, which saves disk space and bandwidth. With none ticked, it downloads them for every distro. Userland patchsets are not filtered.

Agents load only patches that TuxCare signed, whatever Patch Source ePortal uses. See [How KernelCare verifies patches](/live-patching-services/#how-kernelcare-verifies-patches).

**Operate › Kernel patchsets lists the patchsets and where each one stands on every feed.** At the global URL with business units on, an administrator gets a **Business unit** picker that chooses whose feeds the page shows.

![Available KernelCare PatchSets list for the Corporate IT unit, filtered to Used: five patchsets with their server counts, each Enabled or Disabled on the main, staging and test feeds, with a Manage button on each row](/images/eportal-kernel-patchsets.webp)

* **Usage**: amount of servers using particular patchset on any feed. You can click on the number to see a list of servers using the patchset. You can filter the patchset list to show only patchsets that are in use by using the Usage column filter.

* **Patchsets**: name of the patchset. Click on a name will show patchset changelog.

* **Distribution**: shows the Linux distributions that this patchset supports. This column helps you identify which patchsets are relevant for your environment. You can use the [distribution filter](#filtering-patchsets) to view only patchsets for specific distributions.

* **Feed name**: cells show patchset deployment and server usage status on particular feed. Numbers are also clickable to filter server list. Next to the feed's name, the header shows an auto feed's Deploy After, such as `+24h`. It also counts the feed's servers that run this page's patches.

* **Manage**: opens dialog to enable/disable the patchset.

### Patchset deployment statuses

The patchset list shows a status for each patchset in each feed column. The **?** next to the page title explains each one.

* **Enabled**: The patchset is enabled and available for servers to use.
* **Disabled**: The patchset has been disabled by the administrator. It remains in the feed but is not available to servers.
* **Blocked**: The patchset is blocked on the patchserver, indicating it should not be used (e.g., due to known issues). Blocked patchsets are automatically disabled in ePortal and cannot be managed through the UI.
* **Undeployed**: The patchset has been downloaded but is not yet deployed to the feed.
* **Not downloaded**: The patchset has not been downloaded to ePortal yet.
* **Not available**: The patchset is unavailable for the feed (disabled on the patchserver but not blocked).
* **Enabled (!)**: Warning status - the patchset is enabled in ePortal but has been disabled or is no longer available on the patchserver. This indicates a conflict between the local ePortal configuration and the patchserver state. Possible causes include:
  * The patchset was disabled on the patchserver after it was enabled in ePortal (e.g., due to discovered issues, deprecation, or replacement)
  * The patchset may have been removed from the patchserver for a specific feed or channel

  When you see this status, you should review the patchset and consider disabling it in ePortal or updating to a newer patchset if available. Servers using this patchset may encounter issues.
* **Enabled later**: the feed's Deploy After still holds the patchset back. An auto-update enables it once the wait is over. To see when, point at the cell or tab to it.

### Filtering patchsets

You can filter the patchset list:

* **Usage filter**: Filter to show only patchsets that are currently in use by servers (i.e., have at least one server actively using them). This helps you focus on active patchsets or identify which ones can be safely removed. See the [Usage column](#patchset-deployment) description above for more details.

* **Distribution filter**: Filter patchsets based on Linux distribution. This allows you to view only patchsets relevant to specific distributions (e.g., Ubuntu, Debian, RHEL-based), making it easier to manage patchsets for your environment. The filter works with the [Distribution column](#patchset-deployment) to help you find relevant patchsets.

* **Show unavailable patchsets**: By default, patchsets that became unavailable (disabled on the patchserver) are hidden from the patchset list. Enable this toggle to display all patchsets, including those that are unavailable. This can be useful for troubleshooting or viewing the complete list of patchsets.

### Manage patchset page

**The Manage button opens a dialog that sets what happens to the patchset on each feed of the unit.** Each feed row has an action, and **Here now** shows where the patchset stands on that feed.

![Manage dialog for patchset K20261215_0012 in the Corporate IT unit: What's in it reads 37 CVEs fixed, the main and staging feeds are set to Do nothing and the test feed to Enable, each feed Not downloaded, with Apply, Disable All Feeds and Enable All Feeds buttons](/images/eportal-manage.webp)

* **Enable all up to this patchset**: enables this patchset and every older one, except those disabled on the feed, and downloads any it lacks. Newer patchsets stay as they are. A patchset deployed from an archive doesn't offer it.
* **Enable**: enables this patchset alone, and downloads it if needed.
* **Disable**: disables this patchset alone and holds it disabled, so automatic updates and **Enable all up to** skip it. The feed stops serving it. A server that already loaded it keeps it until it is unloaded.
* **Undeploy down to this patchset**: removes this patchset and every newer one from the feed, disabled or not. An automatic update can deploy them again.
* **Disable down to this patchset**: new in 4.0. Disables every patchset the feed serves from this one up, and holds them disabled, so automatic updates skip them. The feed stops serving them. A server that already loaded them keeps them until they are unloaded. A newer patchset the feed doesn't serve yet can still arrive with an automatic update.

**The "up to" and "down to" actions follow the feed's patchset list by name and stop at the patchset you manage.** **Enable all up to** never enables a newer patchset, and the "down to" actions never touch an older one. An enable takes effect at once, whatever the feed's Deploy After. The **?** next to **Actions** explains each action in the dialog.

**Disable All Feeds** and **Enable All Feeds** apply **Disable** or **Enable** to every feed in the dialog. A feed whose channel doesn't offer the patchset is skipped, and the confirmation says so.

**Before anything changes, ePortal shows what the actions do and which servers they reach.** Click **Apply**, and the **Confirm deployment** dialog opens. For each feed it lists the patchsets that change state, the number of servers affected and their host names.

![Confirm deployment dialog for K20261215_0012: 125 servers affected on 1 feed, the test feed's Enable takes the patchset from Not downloaded to Enabled, and the first five of the affected servers are listed](/images/eportal-manage-confirm.webp)

* **To run the actions,** click the confirmation's own button. It repeats the name of the button you clicked, such as **Apply**, and is red when an action disables or removes patchsets.
* **If the servers change before you confirm,** for example a server registers on the feed, ePortal applies nothing and says how many servers the actions now affect. Open the dialog again to review the new list.
* **If the patch source can't be read,** the dialog warns you and works from the patchsets ePortal already has. A deploy you confirm then applies from that local store.

For what each state means, see [Patchset deployment statuses](#patchset-deployment-statuses).

To roll the main feed back from the CLI, run `unroll`. It does a **Disable down to this patchset** on the main feed of the default unit:

```text
# kc.eportal --unroll 16012017_1
```

Or use the stream-specific commands:

```text
# kc.eportal kcare unroll 16012017_1
# kc.eportal libcare unroll U20210129_02
```

To also delete the named patchset, add `--delete`. The newer patchsets stay disabled:

```text
# kc.eportal kcare unroll 16012017_1 --delete
# kc.eportal libcare unroll U20210129_02 --delete
```

### Automatic updates

To update a feed automatically, tick **Auto Update** on its form under Configure › Fleet › Feeds. The **default feed**, `main`, takes it too. A cron job, as the next section shows, is another way. For when the update runs and what Deploy After counts from, see [How the automatic update runs](#how-the-automatic-update-runs).

### Automatic updates on default feed

It is possible to configure automatic updates on the **default feed** by creating a cron job. The following commands can be used to receive these updates.

The command below determines if the latest patchsets are available and installs them to the **default feed**:

```text
# kc.eportal --get-latest
```

### Script to deploy release from a file

If you have no opportunity to connect your ePortal server to the KernelCare patch server to download patchsets directly from it, you can do it manually.

If you have a location with already downloaded patchsets, and would like to identify the latest patchset file to be moved, you can compare the lists of archives you have with the content of the `/usr/share/kcare-eportal/arch/` folder.

After that, upload the selected patchsets to your ePortal server and run the `kc.eportal --deploy` command for each of them.

#### Example

Lets find out the difference between a test and a production ePortal instances:

```text
$ comm -23 \
    <(ssh eportal-test "ls /usr/share/kcare-eportal/arch/K*.tar.bz2" | sort -h) \
    <(ssh eportal-prod "ls /usr/share/kcare-eportal/arch/K*.tar.bz2" | sort -h) | tee patchsets.diff
```

Upload patchsets to the production:

```text
$ cat patchsets.diff | xargs -Phav {} rsync -iv eportal-test:{} /tmp/
$ rsync -Phav /tmp/K*.tar.bz2 eportal-prod:/tmp/
```

Run the deployment tool with patchset file name as a parameter:

```text
$ ssh eportal-prod 'ls /tmp/K*.tar.bz2 | sort -h | xargs -n1 kc.eportal kcare deploy'
2021-12-02 01:25:06,555 - eportal.patches - INFO - K04082020_1 was enabled in main
...
```

:::danger Note
Do the procedure above *separately* for every other type of patchset, such as LibCare. Use corresponding file prefixes and commands like `kc.eportal libcare deploy`.
:::

### Clean obsolete releases

The list of provided patchsets is reduced once in a month (old patchsets that have newer versions are removed), but resources are not deleted from ePortal machine. The control of resource deletion is in charge of the ePortal administrator. To free disk space on ePortal old release resources could be removed.

To check what releases will be removed:

```text
# DRY_RUN=1 kc.eportal --clean-releases
```

To remove obsolete releases:

```text
# kc.eportal --clean-releases
```

## LibCare PatchSet Deployment

**Operate › Userland patchsets manages the LibCare patchsets.** They come from the same Patch Source, so they need no setup of their own. The page has the same columns, filters and **Manage** button as [Kernel patchsets](#patchset-deployment).

![Operate menu open with Userland patchsets selected, above the Available Userland PatchSets list with its main, staging and test feeds](/images/eportal-userland-patchsets.webp)

### Disable arbitrary patchset

To disable a patchset, run the following command:

```
kc.eportal kcare unroll K20210129_02
```

If you want to remove patchsets instead of disabling them, you can use the
`--delete` option:

```
kc.eportal kcare unroll K20210129_02 --delete
```

### CLI to install the latest patchsets

To update the default feed, run the following command:

```text
# kc.eportal libcare update
```

To update the `test` feed, run the following command:

```text
# kc.eportal libcare update --feed test
```

To update all auto-feeds, run the following command:

```text
# kc.eportal libcare auto-update
```

### CLI to deploy patchset from archive

```text
~$ kc.eportal libcare deploy --help
usage: kc.eportal libcare deploy [-h] [--feed FEED] [--disabled] archive

positional arguments:
  archive      path to archive

optional arguments:
  -h, --help   show this help message and exit
  --feed FEED  feed to deploy archive to
  --disabled   do not enable patchset after deploy
```

For example:

```text
# kc.eportal libcare deploy --feed test /tmp/U20210129_02.tar.bz2
```

This command will deploy and enable the `U20210129_02` patchset in to the `test` feed.

## QEMU PatchSet Deployment

:::danger Note
QemuCare is deprecated. No new patchsets have been released since January 2025. KernelCare 3.4 (February 2026) and later don't apply QEMU patches. ePortal 3.3-3 and later no longer offer QemuCare for new keys, but still manage QEMU patchsets, as below.
:::

**ePortal 4.0 has no menu item for QEMU patchsets.** Their page is still at `https://<eportal>/admin/feeds/?stream=qemu`. They use the same Patch Source credentials, and need no setup of their own.

### Command to install the latest patchsets

To update the default feed, run the following command:

```text
# kc.eportal qemu update
```

To update the `test` feed, run the following command:

```text
# kc.eportal qemu update --feed test
```

To update all auto-feeds, run the following command:

```text
# kc.eportal qemu auto-update
```

### Command to deploy patchset from archive

```text
~$ kc.eportal qemu deploy --help
usage: kc.eportal qemu deploy [-h] [--feed FEED] [--disabled] archive

positional arguments:
  archive      path to archive

optional arguments:
  -h, --help   show this help message and exit
  --feed FEED  feed to deploy archive to
  --disabled   do not enable patchset after deploy
```

For example:

```text
# kc.eportal qemu deploy --feed test /tmp/U20210818_01-qemu.tar.bz2
```

This command will deploy and enable the `U20210818_01-qemu` patchset in to the `test` feed.

## Managing Keys

**A server registers with a KernelCare key, and the key decides its feed and the products it gets.** To list the keys, open Configure › Fleet › Keys.

![Keys list with each key's description, server count against its limit, feed, products and business unit, a Disabled badge on the corporate-it-legacy key, and copy, edit and delete icons on each row](/images/eportal-keys.webp)

* **The key's name** opens its page, where you edit, disable or delete it. The pencil icon does the same.
* **The server count** opens Monitor › Servers, filtered to the [servers registered](#managing-servers) with that key. A bar under it shows how full a key with a limit is.
* **The copy icon** copies the register command, `kcarectl --register <key>`, to run on a server.
* **The bin icon** deletes the key, see [Deleting a key](#deleting-a-key).
* **A Disabled badge** before the description marks a disabled key.

To add a key, click **Create Key**.

![Create Key form with the Key, Description, Server Limit and Feed fields, and the KernelCare, LibCare and Enterprise Support for AlmaLinux - ESU product boxes](/images/eportal-key-form.webp)

* **Key**: the value servers register with, at most 32 characters. Leave it empty to get a random 16-character key. It can't be changed later.
* **Description**: a note for your own use.
* **Server Limit**: how many servers may register with the key, 0 for no limit. A registration past the limit is refused, and servers already registered keep working.
* **Feed**: the [feed](#feed-management) the key's servers get their patches from. A new key uses the default feed, `main`, unless you pick another.
* **Products**: what the key's servers may get.
  * **KernelCare** and **LibCare** are the patch products, for kernel and userspace patches. With neither ticked, the key is for every patch product.
  * **Enterprise Support for AlmaLinux - ESU** is for the Extended Security Updates and FIPS repositories, and works only when ticked. Use a separate key for patches: a key with ESU isn't meant to get them. See the [dedicated section](#deploying-enterprise-support-for-almalinux).

The form no longer offers QemuCare. A key that already has it keeps it, and the API still takes it.

**Saving a different feed or different products on an existing key asks you to confirm first.** The confirmation lists the change and the servers on the key, since every one of them gets its patches from the new feed or products.

### Disabling a key

**A disabled key refuses new servers, and its registered servers get no patches until you enable it again.** The servers stay registered. To disable a key, open its page and click **Disable key**. The confirmation says how many servers stop getting patches and lists them. **Enable key** turns it back on the same way.

From the CLI, add `--disable` or `--enable` to `-a` or `-c`:

```text
# kc.eportal key -c corporate-it-legacy --disable
```

### Deleting a key

**Deleting a key asks what happens to its servers first.**

* **If the key's business unit has another key,** choose to move the servers to it or to delete them. The list of keys shows each one's feed, products and free room. Moved servers take the new key's feed and products, so the patches they get can change.
* **If the key is the last one in its unit,** the servers are deleted with it, and the dialog says so.
* **A key with no servers** is deleted alone.

From the CLI, a key with servers needs `--migrate-servers-to <key>` or `--delete-servers`:

```text
# kc.eportal key -d corporate-it-legacy --migrate-servers-to corporate-it-prod
```

### CLI to manage keys

```text
~$ kc.eportal key --help
usage: kc.eportal key [-h] [-a] [-c] [-d] [--delete-servers] [--migrate-servers-to KEY]
                      [--note NOTE] [--server-limit SERVER_LIMIT] [--feed FEED]
                      [--product {kernel,libcare,qemu,tuxcare-esu}] [--default-products]
                      [--disable | --enable] [--with-state]
                      [key]

list available keys by default

positional arguments:
  key                   key name

options:
  -h, --help            show this help message and exit
  -a                    action: add new key
  -c                    action: change key
  -d                    action: delete key
  --delete-servers      with -d: delete the servers registered under the key along with it. A key
                        that has any needs this or --migrate-servers-to
  --migrate-servers-to KEY
                        with -d: move the servers registered under the key to KEY, then delete it
  --note NOTE           key description
  --server-limit SERVER_LIMIT
                        maximum number of servers allowed
  --feed FEED           feed to associate key to
  --product {kernel,libcare,qemu,tuxcare-esu}
                        products available for the key, can be specified multiple times
  --default-products    set default product list (KernelCare, LibCare, QEMUCare) for the key
  --disable             with -a or -c: refuse new servers, and send registered servers no patches
                        until the key is enabled again
  --enable              with -a or -c: take new servers again, and send registered servers patches
                        again
  --with-state          with no action: add whether each key is enabled, as the last column
```

List keys, with whether each is enabled as the last column:

```text
# kc.eportal key --with-state
```

Autogenerate key:

```text
# kc.eportal key -a
```

Create key with specified value:

```text
# kc.eportal key -a test
```

Set feed to key:

```text
# kc.eportal key -c test --feed test
```

## Managing Servers

**Monitor › Servers lists every server registered with ePortal, with its key, patchset and Patch Status.** To see the servers of one key, click its server count on the [Keys](#managing-keys) list.

![Servers page: the Total, Active, Silent, Never checked in and Needs action counters next to the title, the Delete All, Export CSV, Tag All and Show Filters buttons, and the list with each server's IP, hostname, tags, effective kernel, registration and check-in times, key, patchset, Patch Status and business unit](/images/eportal-servers.webp)

**The counters next to the title filter the list.** Click one to list the servers it counts, and **Total** to list them all again.

* **Active:** servers with a check-in in the last `SERVER_SILENT_AFTER_DAYS` days, 30 by default.
* **Silent:** servers with no check-in for that long.
* **Never checked in:** servers that registered but never sent a check-in.
* **Needs action:** the active servers whose Patch Status asks you to do something. It is part of Active.

The **Check In** time is when the agent last checked in to ePortal. With automatic updates on, that happens on the same schedule as the agent's periodic patch check, every four hours by default. It is not a separate heartbeat. See [KernelCare Enterprise client config file](#kernelcare-enterprise-client-config-file) and [Config options](/live-patching-services/#config-options) for `AUTO_UPDATE` and related settings.

**Show Filters** opens filters for every column and more, such as the tag, its value, the days since the last check-in, and the uptime. The search box finds a server by IP, hostname, server ID, key or tag.

### Patch status

**A server's Patch Status says whether it needs your attention, and its page says what to do.** Click the eye icon on a row, or the Patch Status itself, to open the server's page. Its **Status** card explains the status and gives the next step, and **Last Update Error** shows the error the agent reported.

![Status card of a server: Patch Status Patching failed, the explanation that the last update failed while earlier patches stay applied, the next step to unload another live-patching module, and the Last Update Error saying that a conflicting kernel module is loaded](/images/eportal-server-status.webp)

| Patch Status | What it means | What to do |
|---|---|---|
| Up to date | The server runs the newest patch level deployed on its feed, or newer patches came out less than `PATCH_STATUS_LAG_HOURS` ago, 24 by default. | Nothing. |
| New patches available | Patches are loaded, but the server hasn't applied newer ones its feed has had for longer than that. | Run `kcarectl --update` on the server. If it keeps falling behind, check that `AUTO_UPDATE` is on and read `/var/log/kcarectl.log`. |
| Legacy agent | The patches the server should have need a newer agent than it runs. | Upgrade the `kernelcare` package, then run `kcarectl --update`. |
| Not patched | No patches are loaded and the agent reported no error. A reboot, `kcarectl --unload` or a fresh install leave a server here until its next update. An agent older than kernelcare 3.5 can't report errors, so it shows here too. | Run `kcarectl --info` on the server, then `kcarectl --update`. |
| Patching failed | The agent's last update failed, with or without patches loaded. Patches already loaded stay applied. | Read **Last Update Error** on the server's page, which names the next step for the error, and `/var/log/kcarectl.log`. |
| No patches available | The server's feed has no patches for its kernel yet. | Check that the feed has an enabled patchset for the kernel. A new kernel may not have patches yet. |
| Not registered | The server checks in without a key, or with a key that no longer exists, so it is on no feed. | Register it with a key: `kcarectl --register <key>`. |
| No status | The agent hasn't reported its kernel and patch level yet. A new server does so at its first check-in. | Wait for the next check-in. If it stays, run `kcarectl --info` and check the server can reach ePortal. |

With `PATCH_STATUS_ENABLED` off, servers have no Patch Status: the column doesn't show, and neither does the Needs action counter. The API reports the same statuses, see [Patch status values](/eportal-api/#patch-status-values).

### Tagging many servers

**Tag All adds a tag to, or removes it from, every server the list shows.** Filter the list first, or tick servers to tag only those: the button then reads **Tag All Filtered** or **Tag Selected**.

1. Click **Tag All**.
2. Choose **Add a tag** or **Remove a tag**, the tag, and an optional value.
3. Click **Review**. The dialog counts the servers it will change and lists them.
4. Click **Apply**.

![Tag servers dialog adding the env tag of Research Lab with value staging: the review says it adds the tag to 75 servers and lists the first five](/images/eportal-servers-tag-review.webp)

Apply runs only after a review. Change anything in the dialog, and you review again.

To count the servers of each key from the CLI, run:

```text
$ kc.eportal --list-servers
Count | Key
----- + --------------------------------
    0 | 2shcolu7Y1x6885Q
    2 | 6J89aS44j6OmTr05
```

### Clean inactive servers

**`kc.eportal server clean --inactive` deletes the servers with no check-in for `CLEAN_INACTIVE_SERVERS_AFTER_DAYS` days, 30 by default.** That setting is independent of `SERVER_SILENT_AFTER_DAYS`, which only marks a server silent.

```text
# kc.eportal server clean --inactive
2 servers were deleted
```

* **To pick another age for one run,** pass `--age <days>`.
* **To also delete servers that never checked in,** add `--include-never-checked-in`.

**To clean up automatically, set `CLEAN_INACTIVE_SERVERS_PERIOD` to the seconds between runs,** for example `86400` for once a day. Unset or `0` never runs it, and a change applies after ePortal restarts. To let it delete servers that never checked in too, turn on `CLEAN_INACTIVE_SERVERS_INCLUDE_NEVER_CHECKED_IN`. Set them on the Configuration page, where saving a change that would delete servers first lists them for you to confirm. See [Settings](#settings).

### Server Counts

**[Fleet Health](#fleet-health), the page ePortal opens after you sign in, counts the servers by state.** The **Server Count / Limit** column under Configure › Fleet › Keys counts the servers on each key.

## Managing server tags

**Tags group servers by whatever you choose, such as environment, team or location, and the servers list filters by them.** A tag can carry a value on each server. For example, one `region` tag with the values `us-west-2` and `eu-central-1` covers every location without a tag per region.

To list the tags, open Configure › Fleet › Server Tags. Each tag shows how many servers carry it, and the count opens the servers list filtered to them.

![Server Tags list with the env and region tags of several business units, each with its server count and business unit, under the Delete All, Create Server Tag, Export CSV and Show Filters buttons](/images/eportal-server-tags.webp)

To add a tag, click **Create Server Tag** and enter its name: letters, digits, `_`, `+` and `-`, with no spaces. With business units on, each unit has its own tags, and a tag applies only to its unit's servers.

**There are four ways to tag servers:**

* **One server:** open the server's page from Monitor › Servers, and use its **Tags** tab. Tick a tag to assign it, enter an optional value, and click **Save Tags**. **New Tag** creates a tag from there.
* **Many servers:** use **Tag All** on the servers list, see [Tagging many servers](#tagging-many-servers).
* **From the server itself:** run `kcarectl --tag`, see below.
* **Through the API:** see [Set tags](/eportal-api/#set-tags) and [Tag/untag servers](/eportal-api/#taguntag-servers).

![Tags tab of a server's page with the env, region, role and team tags assigned, each with its value, and the Save Tags and New Tag buttons](/images/eportal-server-tags-tab.webp)

### Using agent CLI to manage tags

**`kcarectl --tag` sets the server's tags from the server, and replaces the tags it had.** Separate tags with `;`, and give a tag a value after `:`:

```text
# kcarectl --tag "env:prod;ubuntu"
```

The server then has two tags: `env` with the value `prod`, and `ubuntu` with no value. ePortal creates a tag that doesn't exist yet, in the server's business unit.

To remove all tags from the server, run:

```text
# kcarectl --tag ""
```

## Feed Management

**A feed is a set of deployed patchsets that the servers of its keys get, so different groups of servers can get different patches.** For example, a `test` feed gets new patchsets first, and the `main` feed gets them a day later, after you check them.

To manage feeds, open Configure › Fleet › Feeds:

![Configure menu open over the Feeds list, with its Fleet, Access and System groups and Feeds highlighted under Fleet](/images/eportal-configure-menu.webp)

![Feeds list with each feed's name, Auto Update, Deploy After in hours, channel and business unit, under the Delete All, Create Feed, Export CSV and Show Filters buttons](/images/eportal-feeds.webp)

To add a feed, click **Create Feed**. To change one, click its name or the pencil icon.

![Create Feed form with the Feed Name field, the Auto Update box, Deploy After (hours) set to 0, and Channel set to Stable](/images/eportal-feed-form.webp)

* **Feed Name:** the name keys refer to.
* **Auto Update:** the automatic update deploys and enables the newest patchsets the feed's channel offers. Off, you deploy what the patchset list offers yourself. Either way, patch source blocks and fixup-only patchsets arrive on their own.
* **Deploy After (hours):** how long the automatic update waits before it deploys a new patchset to the feed. 0 deploys at once. Only Auto Update uses it: a deploy you start yourself never waits.
* **Channel:** which patchsets the feed can get.
  * **Stable** (default): released patchsets only.
  * **Testing** and **Unstable**: also the patchsets still in testing, so they get patchsets before Stable does. Today both offer the same list.

**Saving a change that alters what the feed's servers get asks you to confirm first.** That covers a new channel, turning Auto Update on, and a shorter Deploy After that releases patchsets the feed held back. The confirmation lists the servers on the feed.

### How the automatic update runs

**Every `AUTO_UPDATE_PERIOD` seconds, 600 by default, ePortal fetches the patchset lists of each channel from the patch source, then updates the feeds with Auto Update on.** Fetching a list downloads no archive: a feed downloads the patchsets it deploys. `0` turns automatic updates off. A change applies after ePortal restarts.

**Deploy After counts from when the feed's channel got the patchset, not from when ePortal downloaded it.** ePortal reads that date from the patch source. If the patch source doesn't give one, ePortal uses the time it downloaded the archive. So on a new ePortal or a new feed, the first update deploys the patchsets the channel got more than Deploy After hours ago, and only newer ones wait.

For how agents check ePortal for new patches, see [client configuration](#kernelcare-enterprise-client-config-file).

### Keys and feeds

**Each key names the feed its servers get patches from,** set on the key's form, see [Managing Keys](#managing-keys). A new key uses the `main` feed unless you pick another.

**Deleting a feed moves its keys to the `main` feed.** The confirmation lists the servers that move with them, and the delete is bound to them: if they change before you confirm, ePortal refuses it. The `main` feed can't be deleted.

### CLI to manage feeds

```text
~$ kc.eportal feed --help
usage: kc.eportal feed [-h] [-a] [-c] [-d] [--auto] [--no-auto] [--deploy-after hours]
                       [--channel {default,test,unstable}]
                       [feed]

list available feeds by default

positional arguments:
  feed                  feed name

options:
  -h, --help            show this help message and exit
  -a                    action: add new feed
  -c                    action: change feed
  -d                    action: delete feed (its keys move to the main feed)
  --auto                update feed automatically
  --no-auto             don't update feed automatically
  --deploy-after hours  deploy after specified hours
  --channel {default,test,unstable}
                        patchset channel to use for this feed
```

List feeds:

```text
$ kc.eportal feed
```

Add auto updated feed:

```text
# kc.eportal feed -a test --auto
```

Change feed into delayed feed:

```text
# kc.eportal feed -c test --deploy-after 12
```

## API keys Management

**An API key lets a script call the [ePortal API](/eportal-api/) as a user, without that user's password.** It acts with its owner's permissions, and you can delete it without touching the user or their other keys. A script sends it in the `X-Api-Key` header, see [Signing in](/eportal-api/#signing-in).

To manage API keys, open Configure › Access › API Keys.

![API Keys list with each key's name, owner, creation time, expiration date and business unit, and a delete icon on each row](/images/eportal-api-keys.webp)

**Which keys the list shows depends on who you are:**

* **An administrator outside any unit** sees the global users' keys, and with business units on, every unit's keys too.
* **A Unit Administrator** sees the keys of the unit's users.
* **Any other user** sees their own keys.

To add a key, click **Create API Key**. Any user can create and delete their own keys, a read-only one included.

![Create API Key form with the Key Name field set to ansible-inventory, Expiration date (UTC) set 90 days ahead, and Owner set to admin](/images/eportal-api-key-form.webp)

* **Key Name:** a name that says what uses the key, for example `ansible-inventory`.
* **Expiration date (UTC):** the key stops working at 00:00 UTC on that date. It defaults to 90 days from today, and the earliest date is tomorrow. Leave it blank for a key that never expires.
* **Owner:** the user the key acts as, with that user's permissions. It shows only to a user who manages users: an administrator outside any unit, or a Unit Administrator inside a unit. An administrator can pick any global user, and with business units on, any unit's user, listed as `user (Unit)`. A Unit Administrator picks among the unit's users. Without the field, the key is yours.

**After Create, the API Key Created panel shows the token once.** Copy it with **Copy** and store it safely: ePortal keeps no copy it can show you again. Then click **Done**.

![API Key Created panel with the warning that the token can't be viewed again, the token in a read-only field with a Copy button, and the Done button](/images/eportal-api-key-created.webp)

**Deleting a user deletes their API keys too.**

## Fleet Health

**Monitor › Fleet Health shows how much of the fleet is up to date, and what needs your attention.** It is the page ePortal opens after you sign in. Most counts on it open Monitor › Servers, filtered to the servers they count.

![Fleet Health with 10,000 servers split into Up to date, Needs action and Needs a look, the Needs action group open on its four problems with what to do about each, and the Issues to fix list under it, most urgent first](/images/eportal-fleet-health.webp)

**Three groups split the servers you can see, and add up to all of them.** Each shows its count and its share. Next to the Servers heading, the page counts your servers, keys and feeds, each a link to its list.

* **Up to date:** active servers whose Patch Status is Up to date.
* **Needs action:** active servers with a red Patch Status: New patches available, Legacy agent, Not patched or Patching failed.
* **Needs a look:** every other server. That covers the silent servers, the servers that never checked in, and the active servers with a grey Patch Status: No patches available, Not registered or No status.

**A server's check-in decides first.** A server with no check-in for `SERVER_SILENT_AFTER_DAYS` days, 30 by default, is silent. It counts in Needs a look whatever its Patch Status says. With `PATCH_STATUS_ENABLED` off, servers have no Patch Status, and the groups are Active, Silent and Never checked in.

**Needs action and Needs a look open into one line per problem, with what to do about it.** For example, the line for servers failing to apply patches counts them by error class, such as "The agent could not reach ePortal".

**Issues to fix lists every problem on one line, most urgent first.** It holds the lines of both groups, from servers failing to apply patches down to silent servers. It also lists the enabled keys that use 90% or more of their server limit, since at its limit a key refuses new registrations.

## Distribution

**Monitor › Distribution shows the uptime, CPU architecture, distro and kernel of the servers you select.** ePortal 3.x called this page Overview. Its old address, `/admin/health/`, opens it.

![Distribution page with its filters and Selected servers: 10000 of 10000, above the uptime distribution chart, the max, average and median uptime, and the CPU arch distribution chart, each chart with its table](/images/eportal-distribution.webp)

**The filters at the top select the servers.** They are the servers list's own: **Unit** (for an administrator at the global URL, with business units on), **Tag**, **Tag Value**, **Min days inactive** and **Max days inactive**. The last two bound the days since a server's last kernel check-in. **Selected servers** counts the servers they select, out of all you can see.

**A chart slice opens Monitor › Servers on the servers it counts.** Each chart has a table under it with the same figures, where each row is a link too, but the uptime table's **not reported** row.

### Uptime distribution

**The uptime chart groups the selected servers by how long each has run since its last reboot.**

The donut chart categorizes server uptime into:

- **under 6 months**
- **6 to 12 months**
- **12 to 18 months**
- **over 18 months**

A month here is 30 days. The table counts the servers that report no uptime on a **not reported** row.

Additional metrics:

- **Max uptime**: the longest uptime among the selected servers
- **Average uptime**: average uptime across the servers that report one
- **Median uptime**: median uptime across the servers that report one

### CPU arch distribution

Shows the breakdown of CPU architectures detected on servers.
If the architecture is not reported, it appears as `unknown`.

### OS distribution

**The OS distribution table counts the selected servers per distro and version, by how recently each checked in.**

![OS distribution (top 10) table with KCare active, silent and never checked in, and Userland active and silent server counts per distro, an others row, a total row, and a note on the 40 servers with no KCare key](/images/eportal-distribution-os.webp)

- **KCare active servers**: checked in for KernelCare within `SERVER_SILENT_AFTER_DAYS` days
- **KCare silent servers**: checked in for KernelCare, but not within those days
- **KCare never checked in**: registered, but never checked in
- **Userland active servers**: checked in for a userspace library within those days
- **Userland silent servers**: checked in for a userspace library, but not within those days

The table lists distros by KCare active servers, then silent, then never checked in, most first. Distros with only Userland servers come after them. With more than ten distros, the tenth row, **others**, sums the rest. A **total** row sums all of them.

A note under the table counts the selected servers with no KCare key. Their key is gone, or doesn't serve KernelCare patches, so the KCare columns leave them out.

### Kernel distribution

**The kernel distribution table counts the selected servers per kernel version, such as 5.14, with the same KCare columns.** It follows the same top-10, **others** and **total** rules as the OS table.

![Kernel distribution (top 10) table with KCare active, silent and never checked in server counts per kernel version, an unknown row and a total row](/images/eportal-distribution-kernels.webp)

## How to setup ePortal to use HTTPS

For a certificate from your own CA, see [ePortal with a private CA certificate](/eportal/private-ca/): it covers the chain file, trusting the root CA on every server, and troubleshooting.

Some assumptions for a server where e-portal is deployed:

### Terminate TLS on ePortal public nginx web server

1. A firewall allows connections to 443 port.
2. Private and public keys are downloaded on the server.

* Edit SSL configuration template according to your certificates:

```text
# mv /etc/nginx/eportal.ssl.conf.example /etc/nginx/eportal.ssl.conf
# vi /etc/nginx/eportal.ssl.conf
```

* Include this configuration into the main one:

```text
# sed -e '3iinclude eportal.ssl.conf;' -i /etc/nginx/conf.d/eportal.conf
```

* Restart nginx:

```text
# service nginx restart
```

### Terminate TLS on external balancer

You can use any reverse proxy server of choice to terminate TLS traffic and
forward requests to ePortal instance. The only requirement is to provide correct
`Host` and `X-Forwarded-Proto` headers.

For example balancer nginx config:

```text
server {
   listen       443 ssl;
   server_name  your-eportal-domain;

   # ssl stuff ...
   # ssl_certificate  ...
   # ssl_certificate_key ...

   location / {
      proxy_pass http://eportal-instance-address;
      proxy_set_header Host $http_host;
      proxy_set_header X-Forwarded-Proto https;
   }
}
```

### Update agent configuration

To reach ePortal once it uses HTTPS, update the KernelCare configuration file on every server whose settings have ePortal's IP hard-coded.

To do that, update `PATCH_SERVER` and `REGISTRATION_URL` options:

```text
# vi /etc/sysconfig/kcare/kcare.conf
```

So, after editing your `/etc/sysconfig/kcare/kcare.conf` should contain updated `PATCH_SERVER` and `REGISTRATION_URL` environment variables like in the example below:

```text
PATCH_SERVER=https://eportal_domain_name/
REGISTRATION_URL=https://eportal_domain_name/admin/api/kcare
```

As an alternative you can use ePortal's special endpoint to update patch server address:

```text
# curl -s https://eportal_domain_name/set-patch-server | bash
```

## High availability

**Several ePortal nodes can serve one fleet, in one of two ways.** Agents reach the nodes through one host name, by DNS or a load balancer.

* **[Replication](#replication):** each node keeps its own SQLite database, and the nodes copy changes to each other. It works on every supported distribution, from ePortal 1.28.
* **[PostgreSQL mode](/eportal/postgresql/):** the nodes keep all their state in one shared PostgreSQL database, your own or Amazon RDS for PostgreSQL, and copy nothing, so you can replace a node or add one at any time. It is production-ready from ePortal 4.0, needs PostgreSQL 16 or later, and is not available on CentOS 7, Ubuntu 20.04 or Debian 11.

A cluster uses one of the two: nodes in PostgreSQL mode don't replicate. To move a replicated cluster to PostgreSQL, see [Move a replicated SQLite cluster](/eportal/postgresql/#move-a-replicated-sqlite-cluster).

## Replication

Starting from version 1.28, ePortal supports application level replication. It
allows to propagate changes in both ways – from a leader to followers and from
followers to the leader.

Configuration settings related to replication and can be changed in [ePortal config file](#config-files):

* `NODE_URL`: URL to the self instance, needed for auto-discovery purposes
* `LEADER_URL`: URL to the instance from where to fetch changes
* `REPLICATION_SHARED_KEY`: authorization key to access the replication data
* `REPLICATION_CHECK_CERT`: use strict TLS cert check for replication requests. It can be useful to deploy self signed certificates on replicas and get encrypted replication traffic without getting proper TLS certificate.
* `REPLICATION_CLEAN_AGE`: data age in seconds to leave during oplog cleanup. 7 days by default.
* `REPLICATION_CLEAN_AGGRESSIVE_AGE`: data age in seconds to leave during oplog cleanup for not-important operations. 1 hour by default.

A leader node discovers followers automatically and after that fetches the changes.

You can use any convenient way to balance agent requests to the ePortal cluster. For example, you can add multiple IP addresses to the DNS name or use an HTTP balancer.

### Basic setup

1. Prepare two fresh ePortal instances and assign DNS name to IPs. For example:

   * eportal1.corp -> 192.168.1.11
   * eportal2.corp -> 192.168.1.12
   * eportal.corp -> 192.168.1.11, 192.168.1.12

2. Let's choose `eportal1` as a leader and `eportal2` as a follower.
   `eportal.corp` is a cluster hostname to use on servers with KernelCare
   agent.

   :::danger Warning!
   Please do not use a cluster hostname to perform operations with the ePortal admin UI.
   :::

3. On the `eportal1` define `NODE_URL` and `REPLICATION_SHARED_KEY` in the
   configuration file:

```text
NODE_URL = 'http://eportal1.corp'
REPLICATION_SHARED_KEY = 'secret'
```

4. On the `eportal2` define `NODE_URL`, `LEADER_URL` and `REPLICATION_SHARED_KEY`:

```text
NODE_URL = 'http://eportal2.corp'
LEADER_URL = 'http://eportal1.corp'
REPLICATION_SHARED_KEY = 'secret'
```

5. That's it. After ePortal restart on both hosts, changes on the `eportal1`
   will be replicated to the `eportal2` instance and vice versa.

:::tip Note
You can change the KernelCare agent settings to point to a cluster hostname via:

```text
# curl -s http://eportal.corp/set-patch-server | bash
```

:::

### Adding node to an existing ePortal instance

If you already have a working ePortal instance, you can setup a second node, define `NODE_URL` and `LEADER_URL` on both instances and trigger full sync on the follower instance:

```text
[root@eportal2.corp]$ kc.eportal replication --full-sync
```

### Monitoring

You can use `kc.eportal replication --short-status` CLI command to check replication status. It exits with code `1` if there are some issues with replication and outputs JSON:

```text
{
  "ok": true,       // overall health status
  "lag": 1,         // overall replication lag in seconds
  "last_sync": 1,   // overall sync delta in seconds (how many seconds ago was successful communication with an upstream)
  "upstream": {     // per upstream metrics
    "node2": {
      "ok": true
      "lag": 1,
      "last_sync": 1,
    },
    "node3": {
      "ok": true
      "lag": 1,
      "last_sync": 1,
    }
  }
}
```

### Other replication setups

For one leader and two follower setup:

```text
     +-> leader <-+
     |            |
     |            |
follower1       follower2
```

there is a chance to lose a `leader` node and `follower1`/`follower2` will not communicate with each other. To mitigate this issue, you can deploy a ring replication:

```text
  +-> node1 --+
  |           |
  |           v
node2 <---- node3
```

where each instance follows another node.

### Caveats

1. Replication uses HTTP transport. If you deploy ePortal without SSL termination, the replication data will be transferred as-is unencrypted.

2. For a round-robin balancer setups (DNS or HTTP balancer round-robin) KernelCare agent can run onto replication lag in case of sequential registration and following update. You can introduce 10s timeout or repeat in your configuration management logic to mitigate the issue.

3. Replication log is kept for 7 days. If a node loses connectivity for more than 7 days it skips some changes.

## Deploying KernelCare Enterprise

You can find instructions to install KernelCare agent on http://your-eportal-domain/admin/docs/.

To install agent through ePortal you can use special endpoint `http://your-eportal-domain/install-kernelcare`:

```text
# export KCARE_MAILTO=admin@mycompany.com
# curl -s http://eportal.mycompany.com/install-kernelcare | bash
# kcarectl --register my-key
```

Exporting `KCARE_MAILTO` is an optional step, it helps to configure corresponding entry in `/etc/cron.d/kcare-cron` to receive all notifications related to failed KernelCare updates.

### KernelCare Enterprise client config file

KernelCare Enterprise client configuration file is located in `/etc/sysconfig/kcare/kcare.conf`

Example:

```text
AUTO_UPDATE=True
PATCH_SERVER=http://10.1.10.115/
REGISTRATION_URL=http://10.1.10.115/admin/api/kcare
```

If `AUTO_UPDATE` is set to `True`, the client runs every 4 hours. Each run **checks in** to ePortal (this updates **Check-in** / **last check in** in the admin UI) and tries to download and apply the latest patchsets—so check-in frequency is the same as the automatic “look for updates” cadence, not an extra timer.

`PATCH_SERVER` - server from which patchsets will be downloaded

`REGISTRATION_URL` - URL used to register/unregister server

### Agents that delay updates

**An agent with `UPDATE_DELAY` set gets the newest patch level that has been enabled in its feed for at least that long.** For example, with `UPDATE_DELAY=7d` in `kcare.conf`, the agent skips patchsets enabled in the last 7 days. `AUTO_UPDATE_DELAY` does the same for automatic updates only. Both take days (`7d`) or hours (`24h`), see [Sticky patches](/live-patching-services/#sticky-patches).

**The delay counts from when the patchset was first enabled in the feed.** Disabling and enabling it again, or redeploying it, doesn't restart the count.

**When no level in the feed is old enough, an agent that already runs patches stays on them.** ePortal answers it with the level it reports, and `kcarectl --info` reads, for example:

```text
Patch level 10 (release K20230101) is applied.
UPDATE_DELAY=7d may hold back newer patches.
```

That needs kcarectl 3.0-1 or later, reporting a level the feed serves. Any other agent gets no patches and reports that no patches are available for its kernel. That covers an older agent, a server with no patches loaded, and a level the feed doesn't serve.

**A feed has no level old enough in these cases:**

* the feed is new, or its servers moved to a feed whose patchsets are all younger than the delay;
* the feed or its business unit was deleted and created again;
* its patchsets came from importing a 3.x export, or a 4.0 export made before ePortal kept these dates;
* ePortal was upgraded to 4.0 less than the delay after a prune or a redeploy reset a patchset's date.

The `eportal.delay_current_level` metric counts these answers, see [ePortal Metrics](/eportal/metrics/#agent-latest-requests).

### Deployment Automation

It is possible to use automation tools like Ansible/Puppet/Chef/Salt to install and operate KernelCare on a big number of systems.

The deployment process includes:

* Running `http://your-eportal-domain/install-kernelcare` script. You can pre-download it (verify checksum) or directly execute `curl -s http://your-eportal-domain/install-kernelcare | bash`.
* Registering KernelCare agents using an activation key

#### Ansible

To start the automated deployment, you need to specify the following information:

* ePortal server name (or IP) in the `eportal_srv` Ansible variable. Other config file options can be found at [Config Options](/live-patching-services/#config-options) and
  [KernelCare client config file](#kernelcare-enterprise-client-config-file) (ePortal).

* an activation key in the `activation_key` Ansible variable. Activation keys can be generated in ePortal as described in [Managing Keys](#managing-keys) (ePortal).

Ansible playbook for deployment phase may look like:

```text
- hosts: kernelcare
  vars:
    eportal_srv: http://192.168.250.19
    activation_key: my-key
  tasks:
    - name: Download the installation shell script
      get_url:
        url: "{{ eportal_srv }}/install-kernelcare"
        dest: /root/kc-install.sh
        mode: '0700'

    - name: Run the installation shell script
      command: /root/kc-install.sh

    - name: register KernelCare agents
      command: /usr/bin/kcarectl --register {{ activation_key }}
```

Ansible playbook file example for KernelCare agent removal:

```text
- hosts: kernelcare
  tasks:
    - name: unregister KernelCare agents
      command: /usr/bin/kcarectl --unregister
      ignore_errors: yes
      args:
        removes: /usr/bin/kcarectl

    - name: remove kernelcare package
      package:
        name: kernelcare
        state: absent
```

### Changing ePortal IP/domain

You can change ePortal address at any moment by calling two special endpoints on hosts with KernelCare agent:

```text
# curl -s http://your-eportal-domain/set-kernelcare-repo | bash
# curl -s http://your-eportal-domain/set-patch-server | bash
```

* `set-kernelcare-repo` configures new package repo to download agent updates through ePortal.
* `set-patch-server` configures new address of patch server.

## Deploying Enterprise Support for AlmaLinux

You can find instructions on how to set up [Enterprise Support for AlmaLinux](https://docs.tuxcare.com/enterprise-support-for-almalinux/) on http://your-eportal-domain/admin/docs/

tuxctl is the setup tool for TuxCare's Extended Security Updates product for AlmaLinux. To set up `tuxctl` through ePortal you can use a special endpoint **http://your-eportal-domain/install-tuxcare**:

```text
# curl -s http://eportal.mycompany.com/install-tuxcare | bash
# tuxctl --license-key my-key
```

Where `my-key` should have the `Enterprise Support for AlmaLinux - ESU` product enabled.

## Export and import

**Export and import copy an installation's data into another ePortal, which stays itself.** The importing ePortal keeps its own installation ID, signing key and history, so its registrations stay tied to its ID and nobody is signed out. To move an installation whole, with its history, installation ID and signing key, follow [Migrate ePortal](#migrate-eportal) or restore a [backup](#backup-and-restore) instead.

**The Configure › System › Export/Import page and `kc.eportal export` write the same file:** one gzipped JSON line. The page is open to users with the `admin` role outside any business unit.

![Export/Import page listing what the export file holds and what it leaves out, with the Export button and the Import file field](/images/eportal-export-import.webp)

The file holds:

* users and their API keys, with their password and key hashes;
* business units;
* license keys, in plain text;
* server registrations and their tags;
* feeds;
* the patchsets each feed has deployed, which are enabled, and when each was first enabled;
* the patch source and LDAP connection details that `config.json` holds, as earlier versions kept them, with the patch source password;
* the settings stored in the database, with their secrets.

It leaves out the patch files, the installation ID, the signing key and the history: the audit log, server details, userspace check-ins and patchset deploy times.

**Secrets go into the file as the database stores them.** Without a [settings encryption key](#settings-encryption-key) the stored secrets, such as the patch source password, are readable in it. With a key they stay encrypted, and only an ePortal with the same key can import them. The `config.json` part is always in plain text. Keep every export file where only ePortal's administrators can read it.

### Export

* **On the page,** click **Export**. The browser downloads `eportal-state-<date>_<time>.json.gz`, named in the ePortal host's local time.
* **On the command line,** name the file to write. `kc.eportal export` makes it readable by the ePortal service's user alone:

  ```text
  # kc.eportal export /var/lib/eportal/eportal-state.json.gz
  ```

### Import

**Import into an ePortal of the same version as the one that exported the file, or a later one.** A file in a newer format than this ePortal reads, or with data this ePortal has no place for, is refused, and nothing is written. A section this ePortal doesn't know is skipped, and the import names it. A file that ePortal 3.x exported imports too.

* **On the page,** choose the file under **Import**, click **Import**, and confirm.
* **On the command line,** `kc.eportal import` prints where, when and by which ePortal version the file was exported, and what the import does, then asks before it writes. `--force` imports without asking, and a script needs it, as there is no terminal to ask at:

  ```text
  # kc.eportal import /var/lib/eportal/eportal-state.json.gz
  ```

What an import does:

* **Each user, key, tag, feed and server in the file overwrites the row with the same ID** in this ePortal. Rows only this ePortal holds stay.
* **Each feed's patchsets are deployed, enabled, disabled or removed to match the file.** A patchset whose name ends in `-local` is never added or removed.
* **The file's stored settings replace this ePortal's**, but for the signing key, which this ePortal keeps. A secret is stored encrypted if this ePortal has a settings key. A value encrypted with a key this ePortal doesn't have is refused before anything is written.
* **The file's `config.json` replaces this node's**, on this node only. Values stored in the database, and this node's own config files, apply over it.
* **A 3.x file carries no stored settings**, and leaves this ePortal's as they are.
* **An import can't be undone.** Take a [backup](#backup-and-restore) first.

## Migrate ePortal

Here is a procedure to migrate feed/server/key configuration and patchsets data from one ePortal to another. ePortal version on a new host should be >=1.18 and equal or greater than on an old host.

**The steps below move the whole installation:** its history, installation ID, signing key and stored settings. To copy the data into another ePortal that keeps its own, use [Export and import](#export-and-import).

If you migrate from Debian-based to Debian-based system you can simply:

* Stop ePortal on both hosts.
* Copy `/var/lib/eportal` to a new host. Note: directory owner must stay as `eportal:eportal`.
* Copy config `/etc/eportal/config` if it exists, then run `kc.eportal secure-config` on the new host to give it back to root and the service's group.
* Run migration `/usr/share/kcare-eportal/migratedb.py` on a new host.
* Start ePortal on a new host.

Migration from RHEL-based distro is more elaborate. The steps below use a `$BASE_DIR` variable. For a package install, export it on each host:

```text
# export BASE_DIR=$(kc.eportal config --print BASE_DIR)
```

It prints `/var/lib/eportal`, or `/usr/share/kcare-eportal` on an install that has kept its data there since before version 2.6.

or for docker-based installation use corresponding data directory. For example if you run a container as `docker run -v /var/lib/eportal/data:/var/lib/eportal/data kernelcare/eportal`
use /var/lib/eportal/data as `$BASE_DIR`:

```text
# export BASE_DIR=/var/lib/eportal/data
```

* Stop ePortal on both hosts:

```text
  [old-host ~]# systemctl stop eportal
```

```text
  [new-host ~]# systemctl stop eportal
```

* Remove db files on a new host:

```text
[new-host ~]# rm $BASE_DIR/*.sqlite*
```

* Copy database files `$BASE_DIR/*.sqlite*` from an old host to a new host.

* (Optional) copy `$BASE_DIR/config/config.json`, which holds the LDAP and patch source settings that versions before 4.0 saved. ePortal 4.0 stores them in the database files.

* (Optional) copy ePortal web app settings `/usr/share/kcare-eportal/config/local.py` or for new ePortal `/etc/eportal/config` to `/etc/eportal/config` on a new host if it exists.

* If the old host sets `SETTINGS_ENCRYPTION_KEY`, the new host needs the same key, or it refuses to start. See [Settings encryption key](#settings-encryption-key).

* Copy `$BASE_DIR/instance-id` so our billing can know that the new ePortal was migrated and to avoid double billing.

* Copy patch data `$BASE_DIR/{arch,resources,user-resources}` to a new host.

* Set file owner. For RHEL-based distros:

```text
[new-host ~]# chown -R nginx:nginx $BASE_DIR
```

For Debian-based distros, where nginx's cache directory belongs to `www-data`:

```text
[new-host ~]# chown -R eportal:eportal $BASE_DIR
[new-host ~]# chown -R www-data:www-data $BASE_DIR/cache
```

* If you copied `/etc/eportal/config`, give it back to root and the service's group:

```text
[new-host ~]# kc.eportal secure-config
```

* Run migration `/usr/share/kcare-eportal/migratedb.py` on a new host.

* Start ePortal on the new host:

```text
[new-host ~]# systemctl start eportal
```

### Migration to docker container

Let's suppose that we're going to use dockerized eportal on the same host.

The easiest way to migrate is to reuse the data directory. It can be mounted when the container starts.

```text
docker run -d --rm --network=host -v /var/lib/eportal:/var/lib/eportal/data kernelcare/eportal:latest
```

If you prefer to use a named volume for data-dir then all data should be copied from ```/var/lib/eportal``` to the volume (see [Docker docs](https://docs.docker.com/reference/cli/docker/container/cp/))

If you have custom configuration at ```/etc/eportal/config``` you can pass it using environment variables or
mount this configuration file directly into the container like this ```-v /etc/eportal/config:/etc/eportal/config:ro```.
Keep the mounted file root's, mode `0640`, in the group that owns the container's data directory, as [Mounted config file](#mounted-config-file) shows.


## Backup and restore

**A backup holds the whole installation, so keep it as safe as the secrets in it.** The archive holds the databases, with the stored settings and the [signing key](#signing-key), and `/etc/eportal/config`, which may set the [settings encryption key](#settings-encryption-key). Since 4.0, `kc.eportal backup` writes an archive only its owner can read. To copy the data into another ePortal that keeps its own installation ID and signing key, use [Export and import](#export-and-import) instead.

### Create backup

kc.eportal utility have an option to create a data backup

`kc.eportal backup <path_to_archive>` - creates an archive with a backup.

```text
# kc.eportal backup /var/lib/eportal/backups/eportal_$(date '+%Y-%m-%d').tar.gz
```

### Backup databases only

To backup only the databases without patchset files:

```text
# kc.eportal backup-db /var/lib/eportal/backups/db_backup
```

Use the `-v` or `--verbose` flag to see operation progress:

```text
# kc.eportal backup-db -v /var/lib/eportal/backups/db_backup
```

This is useful when you only need to backup configuration and server data without the large patchset files. For full backups including patchsets, use the [backup command](#create-backup) instead.

### Restore data from a backup

:::danger Warning!
IMPORTANT: ePortal should be stopped before restore process.
:::

The restore command supports several options to control what gets restored:

* `--db` - restore database data only
* `--config` - restore config.json only
* `--instance-id` - restore instance ID only
* `--data` - restore database and config.json (default)
* `--full` - restore all data (databases, config, instance ID, and patchset files)

See the [backup section](#backup-and-restore) for information on creating backups.

For example, to restore everything:

```text
# systemctl stop eportal
# kc.eportal restore --full /var/lib/eportal/backups/eportal_backup.tar.gz
# kc.eportal kcare download-missing
# kc.eportal libcare download-missing
# systemctl start eportal
```

To restore only the database and configuration:

```text
# systemctl stop eportal
# kc.eportal restore --data /var/lib/eportal/backups/eportal_backup.tar.gz
# systemctl start eportal
```

`download-missing` commands ensure patchset state on disk corresponds with a state
in db.

### Backup and restore for ePortal docker container

Volume backup process can be performed according to [Docker's guide to backing up, restoring or migrating data volumes](https://docs.docker.com/engine/storage/volumes/#back-up-restore-or-migrate-data-volumes).
For example:
```text
docker run --rm --volumes-from eportal -v $(pwd):/backup ubuntu tar cvf /backup/backup.tar /var/lib/eportal/data/
```

or if you want to make a backup without patchsets (only configs and the database)
```text
docker run --rm --volumes-from eportal -v $(pwd):/backup ubuntu tar
    --exclude '/var/lib/eportal/data/patches'
    --exclude '/var/lib/eportal/data/arch'
    --exclude '/var/lib/eportal/data/resources'
    -cvf /backup/backup.tar /var/lib/eportal/data/
```

That backup could be restored like this
```text
docker run --rm --volumes-from eportal2 -v $(pwd):/backup ubuntu bash -c "cd / && tar xvf /backup/backup.tar"
```

## Config files

* ePortal config: `/etc/eportal/config`. Config for old versions (<1.35): `/usr/share/kcare-eportal/local.py`.
* Web Server (nginx) config: `/etc/nginx/conf.d/eportal.conf`.
* Data directory: `/var/lib/eportal`.
* Legacy data directory (RHEL based distros for old versions <2.6): `/usr/share/kcare-eportal`.

### Config file permissions

**`/etc/eportal/config` is owned by root, mode `0640`, in the service's group:** `nginx` on RHEL-based distros, `eportal` on Debian-based ones. The file may hold secrets such as `DATABASE_URI`, `PATCH_SOURCE_PASSWORD` and `REPLICATION_SHARED_KEY`, and root runs it as Python code.

ePortal checks the file at each start. The file is wrong if:

* other users may read it
* the service's group can't read it
* anyone but its owner may write it
* root doesn't own it

What a wrong file does depends on the database:

* **PostgreSQL mode:** the node refuses to start, and logs the fix.
* **SQLite:** the node starts, and logs a warning with the fix.

To fix the owner and mode, run:

```text
# kc.eportal secure-config
```

The package runs it on every install and upgrade. On RHEL-based distros, the code in `/usr/share/kcare-eportal` belongs to root too, unless ePortal still keeps its data there.

## Stopping & starting

To stop/start/reload/restart configuration of nginx server:

```text
# systemctl stop|start|reload|restart nginx
```

To stop/start/restart ePortal (Python):

```text
# systemctl stop|start|restart eportal
```

## Log files

ePortal log: `journalctl -u eportal`

Nginx ePortal access log: `/var/log/nginx/access.log`

Nginx error log: `/var/log/nginx/error.log`

### Log rotation

By default there is no predefined parameters for ePortal's logs rotation. If you
want to enable it for the files listed above:

* Install `logrotate` package
* Create/edit `/etc/logrotate.d/eportal` configuration file

Example logrotate config:

```text
/var/log/nginx/kcare-eportal.log {
    daily
    rotate 5 # keep 5 last archives
    missingok # it's ok if there is no such file
    notifempty # do nothing if file is empty
    compress
}
```

## Metrics

ePortal can send its metrics to your StatsD collector: see [ePortal metrics](/eportal/metrics/).

## Nagios & Zabbix support

ePortal reports the patch status of every server registered with a key, in a format Nagios and Zabbix can read. Point the `check_kcare` plugin at your ePortal, or query the endpoint yourself.

### Monitoring endpoint

The endpoint takes a registration key and needs no login: the key is the credential.

```text
GET https://eportal.example.com/admin/api/kcare/nagios/<key>
```

The answer is plain text. Its first line holds one count per status:

```text
uptodate=282;outofdate=0;unsupported=0;inactive=0
```

If any server is not up to date, the first line opens with a summary of the most urgent status, and one line per such server follows. Out of date comes first, then inactive, then unsupported. For example:

```text
2 machines are INACTIVE!|uptodate=282;outofdate=0;unsupported=1;inactive=2
web-01.example.com (192.0.2.15) is INACTIVE
web-02.example.com (192.0.2.16) is INACTIVE
db-01.example.com (192.0.2.21) is UNSUPPORTED
```

| Count | Servers it counts |
|---|---|
| `uptodate` | On the newest patch level the key's feed has for their kernel. A server one level behind also counts if it checked in during the last 12 hours. |
| `outofdate` | On an older patch level, with a check-in during the last 2 days. |
| `inactive` | On an older patch level, with no check-in for more than 2 days. |
| `unsupported` | On a kernel the key's feed has no enabled patches for. |

For an unknown key, the answer is `Registration token not found`.

### check_kcare plugin

`check_kcare` is a Nagios plugin that reads the monitoring endpoint and turns the counts into a Nagios status. To install it:

1. Download [check_kcare](https://patches.kernelcare.com/downloads/nagios/check_kcare) into your Nagios plugins directory, for example `/usr/lib/nagios/plugins/`.
2. Run it with `python3`. The plugin is a Python script, and its first line calls a `python` command that many current distributions don't have.
3. Set `KEY_KCARE_NAGIOS_ENDPOINT` to your ePortal's endpoint, with the trailing slash. The plugin appends the key to it. Without the variable, the plugin queries `cln.cloudlinux.com`, not your ePortal.

For example, a Nagios command that checks the servers of the key passed as its first argument:

```text
define command {
    command_name    check_kcare
    command_line    /usr/bin/env KEY_KCARE_NAGIOS_ENDPOINT=https://eportal.example.com/admin/api/kcare/nagios/ python3 /usr/lib/nagios/plugins/check_kcare -k $ARG1$
}
```

The plugin takes these options:

* `-k`, `--key <key>`: the registration key whose servers to check.
* `-c`, `--critical <list>`: the statuses that make the check CRITICAL, comma-separated. `o` is out of date, `i` inactive, `u` unsupported kernel. Default: `o`.
* `-w`, `--warn <list>`: the statuses that make the check WARNING, with the same letters. Default: `i,u`. The plugin reads them only when it finds no CRITICAL status.
* `-z`, `--zabbix`: Zabbix output, described below.

The plugin exits with the Nagios status code: `0` OK, `1` WARNING, `2` CRITICAL, `3` UNKNOWN. UNKNOWN means the plugin could not read a status: an HTTP or network error, an empty or unexpected answer, or an unknown key (`Invalid credentials`). A `-k` with no value exits with `2`, CRITICAL.

The plugin's output is a summary, such as `All 282 servers are up to date`, then `|` and the counts as performance data. To see which servers the counts cover, query the [monitoring endpoint](#monitoring-endpoint).

To use the plugin with Zabbix, run it with `-z`. The first line of the output is then the status: `OK`, `Warning`, `Error` or `Unknown`. The summary follows on the next line.

:::tip Note
`check_kcare -l <login> -p <token>` checks a partner account on CLN. ePortal does not support it: use `-k` with a registration key.
:::

### Zabbix

Zabbix runs `check_kcare` as an external check. These steps work on Zabbix 7.0 and 8.0:

1. On the Zabbix server, download `check_kcare` to `/usr/lib/nagios/plugins/`, as [above](#checkkcare-plugin).
2. Create the script `/usr/lib/zabbix/externalscripts/check_kcare`, with your ePortal's address in it. If `ExternalScripts` in `zabbix_server.conf` names another directory, put the script there.

   ```sh
   #!/bin/sh
   export KEY_KCARE_NAGIOS_ENDPOINT=https://eportal.example.com/admin/api/kcare/nagios/
   exec python3 /usr/lib/nagios/plugins/check_kcare "$@"
   ```

3. Make the script executable:

   ```sh
   chmod 755 /usr/lib/zabbix/externalscripts/check_kcare
   ```

4. Add an item to a host in Zabbix:
   * **Type**: External check
   * **Key**: `check_kcare["-z","-k","<key>"]`, with your registration key
   * **Type of information**: Text
5. Add a trigger for each status you want to hear about. `<host>` is the host that has the item:

   ```text
   find(/<host>/check_kcare["-z","-k","<key>"],,"regexp","^Error")=1
   find(/<host>/check_kcare["-z","-k","<key>"],,"regexp","^Warning")=1
   find(/<host>/check_kcare["-z","-k","<key>"],,"regexp","^Unknown")=1
   ```

:::warning Warning
Don't put the downloaded plugin itself in the external scripts directory. On a server without a `python` command it can't start: the item stores an error message, and none of these triggers fires.
:::

The `kcare_zabbix_template.xml` file published next to the plugin is a Zabbix 2.0 export. Zabbix 7.0 and 8.0 refuse to import it.

## Usage reports

In common case, usage reports are sending automatically but when it's not possible, ePortal will try to send report as an email. That requires configured Sendmail (SSMTP) on the host. You can find a short instruction below.

If mail sending attempt fails, ePortal will save the reports in `/usr/share/kcare-eportal/reports` which should be sent manually.

### How to configure Sendmail (SSMTP)

First of all you need to install `ssmtp`:

```text
# yum install -y ssmtp
```

Edit `/etc/ssmtp/ssmtp.conf` file in accordance with your SMTP server
configuration. Here is a simple config file describing a common way to connect
to Gmail accounts:

```text
root=username@gmail.com
mailhub=smtp.gmail.com:587
hostname=localhost
UseSTARTTLS=YES
AuthUser=username@gmail.com
AuthPass=xxxxxxxxxxxxxxxxxxx
FromLineOverride=YES
TLS_CA_File=/etc/ssl/certs/ca-certificates.crt
```

Actual location of a TLS_CA_Files depends on Linux distribution:

```text
"/etc/ssl/certs/ca-certificates.crt",                // Debian/Ubuntu/Gentoo etc.
"/etc/pki/tls/certs/ca-bundle.crt",                  // Fedora/RHEL 6
"/etc/ssl/ca-bundle.pem",                            // OpenSUSE
"/etc/pki/tls/cacert.pem",                           // OpenELEC
"/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem", // CentOS/RHEL 7
```

Also you could get if from:

```text
# curl-config --ca
```

Now you can test a connection:

```text
$ echo -n 'Subject: test\n\nTesting ssmtp' | sendmail -v some-recipient@gmail.com
```

## Custom environment variables

**ePortal 4.0 no longer reads the `/usr/share/kcare-eportal/environment` folder.** Earlier versions loaded each file there into the ePortal process's environment.

* **A setting you kept there** moves to the [ePortal config file](#config-files).
* **An environment variable for the ePortal service** goes in `/etc/eportal/service.env`, one `NAME=value` line each. systemd loads that file into every process of the `eportal` service.

For example, with `PUSH_METRICS` on, to send metrics to a StatsD server on another host:

```text
# echo 'STATSD_HOST=192.0.2.10' >> /etc/eportal/service.env
# systemctl restart eportal
```

## Authentication using Single Sign On

ePortal supports Single Sign On authentication by "OAuth 2.0" standard, "Authorization Code" flow.

### SSO Configuration

To enable SSO you need to configure OAuth2 authentication service provider and ePortal.

#### Okta Application setup example

You set up your OpenID Connect application inside the Okta Admin Console:

1. In the Admin Console, go to **Applications** > **Applications**.

2. Click **Create App Integration**.

3. On the Create a new app integration page, select **OIDC - OpenID Connect** for the **Sign-in method** and then select **Web Application** as the **Application type**.

4. Fill in the **Application Settings**.

| **Setting**           | **Value**
|-----------------------|-------------------------------------------
| Sign-in redirect URI  | http://eportal_ip/admin/sso/login/callback
| Sign-out redirect URI | http://eportal_ip/admin/login

5. Obtain *Client ID*, *Client secret*, the full URL to the `/authorize`, `/token`, `/userinfo` endpoints.

#### ePortal setup

On the ePortal machine, configure SSO settings.

Edit [ePortal config file](#config-files):

```text
OIDC_AUTH_URL="https://dev-61441893.okta.com/oauth2/v1/authorize"
OIDC_TOKEN_URL="https://dev-61441893.okta.com/oauth2/v1/token"
OIDC_USERINFO_URL="https://dev-61441893.okta.com/oauth2/v1/userinfo"
OIDC_LOGOUT_URL="https://dev-61441893.okta.com/oauth2/v1/logout"

OIDC_CLIENT_ID="0Aa134lzhUKj8jDMo5d7"
OIDC_CLIENT_SECRET="AoBNuWRLRu2dxIR3Q0btO53N1entmGxBjQqwmjVL"
```

Restart ePortal (see the [Stopping & Starting](#stopping-starting) section, choose a corresponding OS).

If all settings configured correctly the new **Sign In with SSO** button has to appear on login page `http://eportal_ip/admin/login`

![ePortal 4.0 sign-in page with the Username and Password fields, and the Sign In and Sign In with SSO buttons](/images/eportal-login-sso.webp)

## Custom patchsets storage

By default patchsets and databases are stored in `/var/lib/eportal`. You can configure it to use split storage, for example to keep patchsets on external block device.

:::danger Note
For ePortal installations prior to version 2.6-1, patchsets and databases were stored in `/usr/share/kcare-eportal` by default on RHEL-based systems. When upgrading these installations to newer ePortal versions, the original storage location is preserved and continues to be used.
:::

Edit [ePortal config file](#config-files):

```text
PATCHES_DIR = '/path/to/patchsets/storage'
```

Run:

```text
# kc.eportal sync-nginx-conf
```

It initializes storage and makes corresponding modifications to nginx config to serve patchsets from a new place.

And restart `nginx` and `eportal` services to apply changes:

```text
# systemctl restart eportal nginx
```

## Troubleshooting

If you have any questions regarding setting up and operating ePortal, please reach out to the support team.
To simplify the analysis of a problem, it is often necessary to provide additional information about the system environment.
It is recommended to use the ePortal CLI to collect this information and submit it to support.

Run:

```text
# kc.eportal doctor
```
In order for the auto-submission to work, you need to configure patch source (see [PatchSet deployment](#patchset-deployment)).

If you experience problems configuring the patch source or have problems accessing the Internet, you can generate a report and submit it manually.

```text
# kc.eportal doctor --no-send
```

The above command will create an archive with the collected data and output the path to it.
You can inspect the contents of the archive if necessary and then send it to the support team.

**Configure › System › Send doctor report does the same from the UI.** It is open to users with the `admin` role outside any business unit. Under **Report delivery**, choose one:

* **Upload to TuxCare support** sends the report through the patch source, which must be set, and shows a reference to give support.
* **Generate only and download** keeps the report on this node, for you to download, for `DOCTOR_REPORT_RETENTION_PERIOD`.

## Related Pages

<RelatedPages>

* ![](/images/bolt.webp) [KernelCare](/live-patching-services/) — Live patches for the Linux kernel
* ![](/images/wrench.webp) [ePortal API](/eportal-api/) — Endpoints for servers, hosts and feeds

</RelatedPages>
