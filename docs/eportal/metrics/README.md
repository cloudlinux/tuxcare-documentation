# ePortal Metrics

ePortal can send its metrics over StatsD to a collector you run. The metrics show check-in throughput, database health, how ePortal answers agents' `/latest` requests, and, on a cluster, the state of the nodes. ePortal sends them to the StatsD address you set, never to TuxCare.

Most metrics are off by default. Seven counters are always sent, to `localhost:8125` unless you set another address: the tables under [Metrics](#metrics) mark them. To use the metrics:

1. [Turn on `PUSH_METRICS`](#turn-metrics-on).
2. [Point ePortal at your collector](#point-eportal-at-your-collector) with `STATSD_HOST` and `STATSD_PORT`.
3. Restart ePortal.

## Turn Metrics On

`PUSH_METRICS` turns on sending. Its default is `False`, and a change applies after a restart.

Set it in one of these places:

* **The UI:** **Configure › System › Configuration**, in the **Reporting** section.
* **The CLI:**

  ```text
  # kc.eportal settings set PUSH_METRICS true
  ```

* **The config file** of a package install, `/etc/eportal/config`:

  ```text
  PUSH_METRICS = True
  ```

* **A Docker container:** the `EPORTAL_PUSH_METRICS` variable.

  ```text
  docker run ... -e EPORTAL_PUSH_METRICS=true ...
  ```

A value set in the UI or with the CLI wins over the file and the variable. To see the value in effect and where it comes from, run:

```text
# kc.eportal settings get PUSH_METRICS
```

Then restart ePortal: `systemctl restart eportal` on a package install, or restart the container. On a cluster, restart every node.

## Point ePortal at Your Collector

ePortal sends the metrics as UDP datagrams to the host and port that two environment variables name:

| Variable | Default |
|---|---|
| `STATSD_HOST` | `localhost` |
| `STATSD_PORT` | `8125` |

These are environment variables of the ePortal service, not settings, so the UI and `/etc/eportal/config` do not set them.

**Use an IP address for `STATSD_HOST`.** ePortal looks the host up when it starts, whatever `PUSH_METRICS` says. A name that does not resolve at that moment, or a `STATSD_PORT` that is not a number, stops ePortal from starting. The service can start at boot before DNS answers.

* **Package install:** add them to `/etc/eportal/service.env`, which the `eportal` systemd unit reads, then restart the service.

  ```text
  # cat >> /etc/eportal/service.env <<EOL
  STATSD_HOST=statsd.example.com
  STATSD_PORT=8125
  EOL
  # systemctl restart eportal
  ```

  The uWSGI processes also read `/etc/eportal/env`, a daemontools-style directory: a file named after each variable, holding its value, such as `/etc/eportal/env/STATSD_HOST`.

* **Docker:** pass them to the container.

  ```text
  docker run ... -e STATSD_HOST=statsd.example.com -e STATSD_PORT=8125 ...
  ```

  Inside a container, `localhost` is the container itself, unless it runs with `--network=host`.

## How ePortal Sends Metrics

Each metric is a StatsD counter or gauge. Tags follow the name, separated by commas. For example, a node that ran its `auto-update` job sends this line:

```text
eportal.job,job=auto-update,outcome=ran:1|c
```

* **Gauges** report a current value. ePortal sends the replication gauges every 30 seconds, and the others every 3 seconds.
* **Per-process gauges** end in `,worker-<id>`. Each web worker sends its own, numbered from 1, and the check-in server sends `worker-0`.
* **Counters** count events. `eportal.block.read`, `eportal.block.write`, `eportal.dropped_checkins` and `eportal.db_errors` go every 3 seconds, as their change since the last send. The other counters go as the events happen.

## Metrics

The tables group the metrics by what they show. ePortal sends a metric marked **always sent** whatever `PUSH_METRICS` says, to the same address. Every other metric needs `PUSH_METRICS` on.

### Check-Ins

| Metric | Type | What it shows | What to watch |
|---|---|---|---|
| `eportal.success_checkins_kernel` | counter, always sent | Kernel check-ins written to the database. On a replicated SQLite cluster, each node counts the check-ins it replays too. | A drop to 0 while agents run: check-ins are not being saved. |
| `eportal.success_checkins_userspace` | counter, always sent | LibCare check-ins written to the database, for registered servers. On a replicated SQLite cluster, each node counts the check-ins it replays too. | As for kernel check-ins. |
| `eportal.dropped_checkins` | counter | Check-ins in a batch whose processing failed. Each server's next check-in brings its record up to date. | Any, outside a database failover. |
| `eportal.checkin_queue,worker-<id>` | gauge | Kernel check-ins waiting to be written. Only the check-in server, `worker-0`, holds a queue. | A queue that keeps growing: check-ins arrive faster than ePortal writes them. |
| `eportal.checkin_socket_qlen,worker-0` | gauge | How many check-ins the check-in socket can queue: `net.unix.max_dgram_qlen` when the check-in server started, or 0 if ePortal could not read it. When the queue is full, nginx drops a check-in without logging it. | Under 512: a container started without `--sysctl net.unix.max_dgram_qlen=512`. ePortal also logs a warning at start. |
| `eportal.checkin.trimmed,column=<column>` | counter, always sent | Values from agents' check-ins cut to fit their database column, such as `machine` or `kcare_version`. On a replicated SQLite cluster, each node counts the check-ins it replays too. | A steady rise: an agent sends values longer than ePortal expects. |

### Agent `/latest` Requests

These count the `/latest` requests that reach ePortal. A request that nginx answers from its cache is not counted.

| Metric | Type | What it shows | What to watch |
|---|---|---|---|
| `eportal.checkin.patch_level,outcome=<outcome>` | counter, always sent | Whether the request carried the agent's current patch level: `present`, or why not: `no_query_string`, `decode_error`, `missing_in_payload`, `non_int`. | `decode_error` or `non_int`: an agent sends a report ePortal cannot read. |
| `eportal.hold_decision,outcome=<outcome>` | counter, always sent | Whether ePortal keeps an agent on its current patch level, which it does while that patchset is marked as needing a fixup and no fixup is out yet. Outcomes: `held`, `not_held_no_flag`, `not_held_fixup_available`, `not_held_no_release` (the feed has no patchset at that level), `error`. Counted while `HOLD_ON_REQUIRES_FIXUP` is on, for agents of version 3 or later on a level other than the newest. | `error`: the check failed, and the agent got the newest level. The log has the traceback. |
| `eportal.delay_current_level,outcome=<outcome>` | counter, always sent | A request from an agent of version 3 or later that sets [`UPDATE_DELAY` or `AUTO_UPDATE_DELAY`](/live-patching-services/#sticky-patches) to `<N>d` or `<N>h`, when no patch level in its feed is old enough yet. Outcomes: `kept` (ePortal keeps the agent on the level it reports), `not_found` (the feed does not serve that level, so the answer is 404), `error` (the lookup failed, so the answer is 404). | `error`: ePortal logs a warning with the reason. |
| `eportal.latest.delay_source,outcome=error` | counter, always sent | A request with an update delay that ePortal counted from the patchset's deploy date. ePortal could not read the date the patchset was first enabled in the feed. | Any: a redeploy resets the deploy date, so the delay may run longer than it should. ePortal logs a warning, at most once a minute. |

### Database

| Metric | Type | What it shows | What to watch |
|---|---|---|---|
| `eportal.db_errors` | counter | Failures to open a write transaction in the web workers and the check-in server. Other database errors are not counted. | Any, outside a database failover. |
| `eportal.db.pool_in_use,worker-<id>` | gauge | PostgreSQL connections in use in the process's busiest connection pool. A pool holds up to `DATABASE_POOL_SIZE` + `DATABASE_POOL_MAX_OVERFLOW` connections. Always 0 on SQLite. | Over 80% of that cap. |

### Processes

| Metric | Type | What it shows | What to watch |
|---|---|---|---|
| `eportal.maxrss,worker-<id>` | gauge | The peak resident memory of a web worker or the check-in server, in kilobytes. | Steady growth over days. |
| `eportal.block.read` | counter | Block input operations of the web workers and the check-in server. | No set threshold. |
| `eportal.block.write` | counter | Block output operations of the web workers and the check-in server. | No set threshold. |

### PostgreSQL Mode Only

These metrics come from the cluster jobs and heartbeats of nodes that share a PostgreSQL database. A SQLite node sends none of them.

| Metric | Type | What it shows | What to watch |
|---|---|---|---|
| `eportal.node.clock_skewed` | counter | Each 10-second heartbeat of a node whose clock is more than 5 seconds ahead of or behind the database's. A heartbeat whose round trip takes over 1 second measures nothing. **Configure › System › Cluster** shows each node's clock offset. | Any: fix that node's time sync (NTP). |
| `eportal.job,job=<name>,outcome=<outcome>` | counter | Each node's attempt at a run of a cluster job, such as `auto-update` or `send-report`. Outcomes: `ran`, `skipped` (not due, or another node runs it), `error` (the database refused the claim or the finish, or the job raised), `taken_over` (the job finished, but another node had taken the run over). | A job with no `ran` on any node for 2 of its periods. |

### Replication

These metrics come from [replication](/eportal/#replication) between SQLite nodes. With `PUSH_METRICS` on, every node sends the two gauges, a node with no replication peer too.

| Metric | Type | What it shows | What to watch |
|---|---|---|---|
| `eportal.replication.lag,upstream=<node>` | gauge | How far this node is behind that peer, in seconds: the age of the last change it applied from that peer. A sync that finds nothing new restarts it from 0. `upstream=max` is the largest over all peers. | The same as `lag` in `kc.eportal replication --short-status`. At 60 or more, the command reports the peer as not ok. A node with no peer synced in the last 7 days always sends 99999 with `upstream=max`. That includes every node in PostgreSQL mode and a single node, so alert on these gauges only on replicated SQLite nodes. |
| `eportal.replication.last_sync,upstream=<node>` | gauge | Seconds since this node last synced with that peer. `upstream=max` is the largest over all peers. | 60 or more, as for `lag`, and only on replicated SQLite nodes. |
| `eportal.replication.errors` | counter | Replayed changes that failed on this node and were skipped. Also the change a stopped replay was waiting at, if the peer cleaned it from its log first (check-ins excepted). | Any: the ePortal log has the traceback. |
| `eportal.replication.stopped` | counter | Each replay pass from a peer that stopped. A pass stops at a change this node cannot apply, or at a peer on another replication protocol. A change from a newer ePortal version stops it, and so does a settings change sealed with another `SETTINGS_ENCRYPTION_KEY`. The counter keeps rising while the stop lasts. | Any: `kc.eportal replication --status` names the stop and why. A change from a newer version applies once this node is upgraded. A settings change applies once both nodes run with the same `SETTINGS_ENCRYPTION_KEY`, or with none. |
