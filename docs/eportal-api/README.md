---
sidebarDepth: 1
---

# ePortal API

The ePortal API lets scripts and configuration management tools manage servers, keys, feeds,
patchsets and tags. Every endpoint is under `/admin/api/` and answers in JSON.

The API is idempotent, so you don't need an extra request to check the current state. For
example, deleting an entity that doesn't exist is not an error. Creating or modifying an entity
is one request that brings it to the state you ask for.

The first four sections hold for every endpoint:

* [Signing in](#signing-in)
* [Errors](#errors)
* [Limits](#limits)
* [Business units](#business-units)

## Signing in

**A script signs in with an API key or with a user's name and password, and then acts as that
user, with that user's permissions.**

* **API key.** Send the key in the `X-Api-Key` header:

  ```
  curl -H 'X-Api-Key: <api-key>' https://eportal.example.com/admin/api/keys/
  ```

  The User Log names a key's requests `<owner>/<key name>`, for example
  `api-user/ansible`. To create a key, go to
  **Configure › Access › API Keys** (see [API keys Management](/eportal/#api-keys-management)).
* **Name and password** (HTTP Basic). Each request signs in again and opens a session:

  ```
  curl -u api-user:<password> https://eportal.example.com/admin/api/keys/
  ```

  HTTP Basic checks the password stored in ePortal, never the LDAP, SSO or WebSEAL one. A user
  who signs in through those has no ePortal password, so give that user's scripts an API key. To
  set an ePortal password for a global user instead, run:

  ```
  kc.eportal user -c <name> -p -
  ```

A request with no valid credentials gets `401`:

```
curl https://eportal.example.com/admin/api/keys/
{"error":"unauthorized"}
```

To give a script an account of its own, create a user for it. The command reads the password
from stdin, so it stays out of the shell history. A new user is an admin unless you add
`-r readonly`:

```
kc.eportal user -a api-user -p -
```

To use another header for API keys, set `API_AUTH_HEADER` on the
**Configure › System › Configuration** page. An empty value turns API-key sign-in off.

With business units, a unit's URL signs in only that unit's users and their API keys. A global
user's credentials get `401` there. See [Business units](#business-units).

### HTTP Basic sign-in turned off

**An administrator can turn HTTP Basic sign-in off for the whole ePortal, and then a script
needs an API key.** The API answers a name and password with `401` `{"error":"unauthorized"}`
and sets no session cookie. For the setting and what else it affects, see
[Turn off HTTP Basic sign-in](/eportal/#turn-off-http-basic-sign-in).

`POST /admin/api/register` takes a registration key and no sign-in, so it works either way.

Two paths under `/admin/api/` belong to the admin UI and take no API key. ePortal redirects a
request that carries only an API key to the login page with a `302`:

* `/admin/api/kcare/unregister_by_key.plain`, which needs a user who may manage servers.
* `/admin/api/feed-names`, while `AUTH_RESTRICTED_INDEX` is on.

With HTTP Basic sign-in off, a script can't call either of them.

## Errors

**An endpoint answers each error it expects in JSON, with an `error` code for a script to
branch on.** Some answers add `details` for a person. The codes below hold for every
endpoint. Each endpoint's own codes are in its section.

| Status | `error` | When |
|---|---|---|
| `400` | `Invalid parameters` | A parameter is missing, of the wrong type or out of range. `details` has one item per parameter, and its `loc` names the parameter. |
| `400` | `unknown-params` | `GET /admin/api/servers` got a parameter it doesn't know. `details` lists the names, sorted. |
| `400` | `non-existent-unit` | `unit_id` names no unit. See [Business units](#business-units). |
| `401` | `unauthorized` | The request carries no valid credentials. |
| `403` | `forbidden` | The user lacks the permission the endpoint needs. |
| `503` | `database-unavailable` | ePortal runs on PostgreSQL, and the database can't take the request now. |

Some answers are not JSON:

* **An unexpected server error** answers `500` with an HTML page.
* **A path or a method that no endpoint here serves** gets an HTML page or a redirect. For
  example, a `GET` to an unknown path under `/admin/api/` redirects to the admin UI.

An invalid value names the parameter, what was sent and what is allowed:

```
curl -u api-user:<password> 'https://eportal.example.com/admin/api/servers?limit=abc'
{"details":[{"input":"abc","loc":["limit"],"msg":"Input should be a valid integer, unable to parse string as an integer","type":"int_parsing","url":"https://errors.pydantic.dev/2.14/v/int_parsing"}],"error":"Invalid parameters"}
```

**`GET /admin/api/servers` refuses a parameter it doesn't know.** A misspelled filter would
otherwise filter nothing and return the whole fleet. Before 4.0, the endpoint ignored such a
parameter. If a request has an invalid value too, the answer reports the invalid value.

```
curl -u api-user:<password> 'https://eportal.example.com/admin/api/servers?hostnme=web01'
{"error": "unknown-params", "details": ["hostnme"]}
```

**On PostgreSQL, a request that the database can't take gets `503` and saves nothing.** The
`details` say why:

* The database is unreachable:

  ```
  {"error": "database-unavailable", "details": "ePortal cannot reach its database, so nothing was saved. Try again later."}
  ```

* The cluster is held read-only for an upgrade (`kc.eportal cluster read-only on`). Reads still
  answer, and every write gets:

  ```
  {"error": "database-unavailable", "details": "The database is read-only while the cluster is upgraded, so nothing was saved. Try again once the upgrade finishes."}
  ```

  A request signed in with a name and password writes a sign-in record, so it gets `503` even
  for a read. A request signed in with an API key reads as before.

## Limits

**A number outside its range gets `400` `Invalid parameters`, naming the parameter and the
bound.** ePortal checks the range before the database sees the value.

| Parameter | Endpoints | Range |
|---|---|---|
| `unit_id`, `tag_id_include`, `tag_id_exclude` | every endpoint that takes them, except `unit_id` on `POST /admin/api/tags` | −2147483648 to 2147483647 |
| `registered_age`, `checkin_age`, `updated_age` | `GET /admin/api/servers` | −365000 to 365000 days, or −8760000 to 8760000 hours with `h` |
| `checkin_age` | `DELETE /admin/api/servers` | 1 to 365000 days |
| `limit`, `offset` | `GET /admin/api/servers`, `GET /admin/api/tags` | 0 to 9223372036854775807 |

`GET /admin/api/servers` checks the three ages in seconds, so its error shows the bound and the
value sent in seconds. For example, 365000 days is 31536000000 seconds:

```
curl -u api-user:<password> 'https://eportal.example.com/admin/api/servers?checkin_age=400000'
{"details":[{"ctx":{"le":31536000000},"input":34560000000,"loc":["checkin_age"],"msg":"Input should be less than or equal to 31536000000","type":"less_than_equal","url":"https://errors.pydantic.dev/2.14/v/less_than_equal"}],"error":"Invalid parameters"}
```

**A negative `limit` or `offset` gets `400`.** Before 4.0, a negative value meant no limit or no
offset. To list every server, send a `limit` at least the size of your fleet. A `limit` of `0`
returns no servers on `GET /admin/api/servers`, and every tag on `GET /admin/api/tags`.

## Business units

**Inside a business unit, a request acts on that unit. At the global URL, the `unit_id`
parameter picks the unit.**

* **A unit's URL** has the unit's name before `/admin/api/`, as in
  `https://eportal.example.com/<unit>/admin/api/servers`. ePortal ignores `unit_id` at a unit's
  URL, so a request never reaches another unit. The **Units** page
  (**Configure › Access › Units**) lists each unit's API URL.
* **The global URL** is `https://eportal.example.com/admin/api/`. There, `unit_id=<id>` acts on
  that unit, and `unit_id=0` on the default unit. Without `unit_id`, the endpoint follows its
  own rule, in the table below.

To find a unit's id, open **Operate › Kernel patchsets** at the global URL and pick the unit in
**Business unit**: the page reloads with `unit_id=<id>` in its address.

A request at the global URL that names a unit:

```
curl -u admin:<password> 'https://eportal.example.com/admin/api/servers?unit_id=2&only_count=true'
{"count": 2191, "result": [], "limit": 10, "offset": 0}
```

**At the global URL, a `unit_id` that names no unit gets `400` and the endpoint does
nothing.** It holds for every endpoint in the table below, reads included. ePortal never refuses
`0` or a request without `unit_id`. At a unit's URL, ePortal doesn't look up the `unit_id` sent.

```
curl -u admin:<password> 'https://eportal.example.com/admin/api/keys/?unit_id=99999'
{"error": "non-existent-unit"}
```

**Without `unit_id`, at the global URL, each endpoint follows one of two rules.** An endpoint
that lists, or finds its target by a value unique across units, acts on every unit. An endpoint
that writes a row, or finds its target by a value unique only within a unit, acts on the
default unit.

| Endpoint | Without `unit_id` at the global URL |
|---|---|
| `GET /admin/api/servers` | every unit |
| `DELETE /admin/api/servers` | every unit |
| `POST /admin/api/delete_server` | the default unit: an IP or a hostname can repeat across units |
| `GET /admin/api/feeds/` | every unit, and each feed carries its `unit_id` |
| `POST /admin/api/feeds/` | the default unit |
| `DELETE /admin/api/feeds/<name>` | the default unit: a feed name is unique only within a unit |
| `GET /admin/api/keys/` | every unit |
| `POST /admin/api/keys/` | the default unit |
| `DELETE /admin/api/keys/<key>` | every unit: a key is unique across units |
| `GET /admin/api/patchsets/`, `POST /admin/api/patchsets/manage` | the default unit |
| `GET /admin/api/users` | the global users, as `unit_id=0` does |
| `GET /admin/api/tags` | every unit |
| `POST /admin/api/tags` | the default unit to create a tag, and every unit to rename one by `tag_id` |
| `DELETE /admin/api/tags/<id>`, `POST` and `DELETE /admin/api/tags/<id>/servers` | every unit |

`POST /admin/api/set_tags` takes no `unit_id`. At the global URL it uses the tags of the
server's own unit.

**The answer depends on the units in the database, not on the `BUNITS` setting.** With `BUNITS`
off, every request is global. An install that once had units still has their rows, and a request
at the global URL still reaches them.

### Answers changed from 3.8

On an install that never had a unit besides the default one, a request without `unit_id` changes
only in the `unit_id` that each listed feed now carries. With units, these requests answer
differently from 3.8:

* `GET /admin/api/feeds/` without `unit_id`, at the global URL, lists every unit's feeds, not
  only the default unit's.
* `GET /admin/api/feeds/` answers each feed with its `unit_id`, for every caller.
* `DELETE /admin/api/keys/<key>` without `unit_id`, at the global URL, deletes a key of any
  unit. 3.8 answered `{"result": 0}` for another unit's key.
* `GET /admin/api/tags?unit_id=0` lists the default unit's tags, not every unit's.
* `POST /admin/api/tags` with a `tag_id` and `unit_id=0` renames only a default-unit tag, and
  answers `404` for another unit's.
* `GET /admin/api/servers?unit_id=<id>` lists that unit's servers. 3.8 ignored the parameter and
  listed every unit's servers.
* A `unit_id` now picks the unit at the global URL on these endpoints, which 3.8 ignored it on:
  `POST /admin/api/delete_server`, the feeds and keys endpoints, the patchsets endpoints,
  `DELETE /admin/api/tags/<id>`, and `POST` and `DELETE /admin/api/tags/<id>/servers`. 3.8
  already took it on `DELETE /admin/api/servers`, `GET /admin/api/users`, and `GET` and
  `POST /admin/api/tags`.
* A `unit_id` that names no unit, at the global URL, gets `400` `non-existent-unit`. In 3.8,
  `POST /admin/api/tags` wrote the tag into that unit, and the other endpoints ignored it or
  matched no rows.

## List servers

**GET /admin/api/servers**

Lists the servers that match every filter you send, one page at a time, and counts them.

Any user can call it, a Viewer included. See [Signing in](#signing-in).

**Query string parameters:**

* `hostname`: String, optional. Return servers whose hostname matches the whole value,
  ignoring case. `%` matches any string and `_` any one character. For example,
  `hostname=web%` matches `web01.example.com`, and `hostname=web` matches only `web`.
* `ip`: String, optional. Return servers whose IP matches the whole value, with the same
  wildcards. For example, `ip=192.0.2.%`.
* `server_id`: String, optional. Return the server with exactly this ID, case included.
  `%` and `_` are plain characters here. Earlier versions of this page called it
  `service_id`, a name ePortal never read. Since 4.0, `service_id` gets `400`
  `unknown-params`.
* `feed`: String, optional. Return servers on this feed. Use `main` for the default feed.
  With business units, the feed of that name in every unit the request reaches matches.
  An empty `feed=` is no filter.
* `key`: String, optional. Return servers registered with exactly this key. An empty
  `key=` is no filter.
* `registered_age`: Integer, optional. Return servers registered more than
  `registered_age` days ago. If `registered_age` is negative then return
  servers registered less or equal -`registered_age` days ago. For example:
  `registered_age=-3` means to return servers registered 3 or less days ago.
  Hours can be specified by adding `h` suffix: `registered_age=4h` selects
  servers registered more than 4 hours ago. For the allowed range, see [Limits](#limits).
* `checkin_age`: Integer, optional. Return servers sent check-in more than
  `checkin_age` days ago. For negative values see `registered_age`. A server that never
  checked in counts as older than any `checkin_age` of 0 or more.
* `updated_age`: Integer, optional. Return servers loaded patches more than
  `updated_age` days ago. For negative values see `registered_age`. A server that never
  loaded patches counts as older than any `updated_age` of 0 or more.
* `is_updated`: Boolean, optional. If `true` then return servers updated to latest
  available patches. If `false` return servers without latest patches. For how it
  differs from `patch_status`, see
  [Two ways to ask whether a server is patched](#two-ways-to-ask-whether-a-server-is-patched).
  With business units, send `unit_id`: at the global URL without it, `is_updated`
  compares each server with the default unit's feed of the same name.
* `patch_status`: String, optional. Return servers with one of these patch statuses. Send
  several as a comma-separated list, or by repeating the parameter, not both. The values
  are in [Patch status values](#patch-status-values).
* `tag`: String, optional. Return servers with a matching tag, ignoring case. `name`
  matches the tag whatever its value, and `name:value` matches that value exactly. For
  example, `tag=env` or `tag=env:prod`.
* `tag_id_include`: Integer, optional. Return servers that have at least one of these
  tags, by tag ID. Send one ID, several comma-separated (`tag_id_include=1,5`), or repeat
  the parameter. `__none__` among them stands for a server with no tags. To find a tag's
  ID, see [List tags](#list-tags).
* `tag_id_exclude`: Integer, optional. Return servers that have none of these tags, in
  the same forms as `tag_id_include`. A server with no tags at all is included.
* `tag_value`: String, optional. Return servers where the value of any of their tags
  contains this text, ignoring case. It checks every tag of the server, not only the tags
  that `tag_id_include` picked.
* `unit_id`: Integer, optional. The business unit to list. Without it, the global URL
  lists every unit's servers. See [Business units](#business-units).
* `limit`: Integer, optional. Limit result to a specified number of entries. By
  default `limit` is 10.
* `offset`: Integer, optional. Set result to a specified offset. `limit` and
  `offset` can be used to iterate through result. The list is sorted by server ID.
* `only_count`: Boolean, optional. Return server count only.
* `iso8601_timeformat`: Boolean, optional. With `true`, the `registered`, `checkin` and
  `updated` times are ISO 8601 with a UTC offset, such as
  `2026-12-13T07:57:28.730948+00:00`. By default they look like
  `2026-12-13 07:57:28.730948`, in UTC.

ePortal refuses a parameter it doesn't know with `400`, so a misspelled filter doesn't
return the whole fleet. See [Errors](#errors).

**Response:**

`count` is the number of servers that match the filters, whatever `limit` and `offset` you
send.

```json
{
    "count": 249,
    "result": [
        {
            "id": "00gOLsYztehhsmLD",
            "registered": "2025-05-25 17:18:27.074680",
            "key": "web-prod",
            "ip": "192.0.2.221",
            "patch_level": 2,
            "uptime": 1362356,
            "kernel_id": "efb7b80f714193a5161341c66492555c08470345",
            "distro_version": "8.10",
            "distro": "AlmaLinux",
            "hostname": "web-prod-132.example.com",
            "machine": "x86_64",
            "processor": "x86_64",
            "release": "4.18.0-553.40.1.el8_10.x86_64",  // installed kernel version
            "version": "#1 SMP",
            "kcare_version": "2.96-1",
            "virt": "kvm",
            "euname": "4.18.0-553.40.1.el8_10.x86_64",   // effective kernel version
            "checkin": "2026-12-13 08:28:08.341005",
            "updated": "2026-12-03 19:14:16.958582",
            "patch_type": "default",
            "patchset": "K20220214_03",
            "secure_boot": null,
            "capabilities": -1,
            "perf_metrics": null,
            "update_error": "Conflicting kernel module kpatch_5_14_0 is loaded",
            "feed": "main",
            "tags": "env:prod;team:web;region:us-west-2",
            "latest_patchset": "K20220214_03",
            "patch_status": "patching_failed"
        },
        ...
    ],
    "limit": 2,
    "offset": 0
}
```

* `tags`: the server's tags as `name` or `name:value`, separated by `;`. `null` for a
  server with no tags.
* `update_error`: the error the agent reported for its last update, empty if none. `null`
  for an agent too old to report one.
* `patch_status`: the server's patch status, one of the values below.
* `latest_patchset`: the newest patchset for the server's kernel on its feed.

`patch_status` and `latest_patchset` are `null` while the `PATCH_STATUS_ENABLED` setting
is off.

**Example:**

List production servers whose last update failed:

```
curl -u admin:<password> 'https://eportal.example.com/admin/api/servers?tag=env:prod&patch_status=patching_failed&limit=2'
```

Count the servers in either of two tags, by tag ID:

```
curl -u admin:<password> 'https://eportal.example.com/admin/api/servers?tag_id_include=1,5&only_count=true'
{"count": 5157, "result": [], "limit": 10, "offset": 0}
```

### Patch status values

**`patch_status` says whether a server needs your attention.** It is the status
**Monitor › Servers** shows, and the filter takes the same values:

| Value | Meaning |
|---|---|
| `up_to_date` | At the newest patch level on its feed, or every newer level came out less than `PATCH_STATUS_LAG_HOURS` ago. Nothing to do. |
| `new_patches_available` | Patches are loaded, and a newer level is available. Run `kcarectl --update` on the server. |
| `legacy_agent` | A newer level is available only to a newer agent. Update the KernelCare agent. |
| `not_patched` | No patches are loaded, and the agent reported no error. Find out why nothing is loaded. |
| `patching_failed` | The agent reported an error, with or without patches loaded. Read `update_error`. |
| `no_patches_available` | The server's feed has no patches for its kernel. |
| `not_registered` | The server has no key, or names a key that doesn't exist on this ePortal, so it is on no feed. |
| `no_status` | The agent hasn't reported a kernel or a patch level yet. |

A value outside this list gets `400`. While `PATCH_STATUS_ENABLED` is off, the
`patch_status` filter gets `400` too.

### Two ways to ask whether a server is patched

**`is_updated` and `patch_status` answer different questions, so they can disagree on one
server.** `is_updated=true` means the server runs the newest level on its feed right now.
`patch_status` forgives a level released less than `PATCH_STATUS_LAG_HOURS` ago (24 by
default). For that long after a release, a server can be `is_updated=false` and
`patch_status: "up_to_date"` at once, and both answers are right.

## Register host

**POST /admin/api/register**

Registers host by provided key and hostname.

**Form (urlencoded) parameters:**

* `key`: String, required. ePortal key to use for registration.
* `hostname`: String, optional. Server's hostname to use.

**Success response (200):**

```json
{
    "server_id": "some-server-id"
}
```

**Error response (400):**

```json
{
    "error": "error code" # invalid-key | key-limit-reached
}
```

**Example:**

```
curl -X POST https://eportal.corp.com/admin/api/register -F key=test
{"server_id":"lw1MO1Du5sF3Cj39"}
```

## Unregister host

**POST /admin/api/delete_server**

Removes the registered servers that match every value you send: an IP, a hostname, a
server ID, or a combination.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Query string or form parameters:**

* `hostname`: String, optional. Server's hostname to delete.
* `ip`: String, optional. Server's IP to delete.
* `server_id`: String, optional. Server's id to delete.
* `unit_id`: Integer, optional. The business unit to delete in. Without it, the global
  URL reaches only the default unit's servers, because an IP or a hostname can repeat
  across units. See [Business units](#business-units).

Endpoint requires at least one parameter `hostname`, `ip` or `server_id`. Without one, the
answer is `400` `{"error": "bad-request", "details": "ip, hostname or server_id are required"}`.

**Each value must match exactly, case included.** `%` and `_` are plain characters here,
unlike in [List servers](#list-servers), so a delete never takes a pattern. The endpoint
reaches only servers whose key exists in the unit: to delete a server whose key is gone,
use **Monitor › Servers**.

**Response:**

Response contains number of deleted servers.

```json
{
    "result": 1
}
```

For example:

```
curl --user admin:admin-password -X POST https://eportal.corp.com/admin/api/delete_server?ip=192.168.1.1
```

Below are examples of using `/admin/api/delete_server` endpoint with various
CM products. Take note, you need a host IP, a hostname or a server_id to delete it via API.
It can be more convenient to use on of:

* if you have an access to a host (it is alive) it's a way more simpler to call `kcarectl --unregister` to delete the host.
* if host is already destroyed you can consider removing inactive servers in bulk: [by check-in age through the API](#bulk-unregister-hosts), or [on the ePortal host](/eportal/#clean-inactive-servers).

## Bulk unregister hosts

**DELETE /admin/api/servers**

Removes the servers whose latest check-in is older than `checkin_age` days.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Query string or form parameters:**

* `checkin_age`: Integer, required, 1 to 365000. Delete servers that sent latest check-in more than `checkin_age` days ago.
* `include_never_checked_in`: Boolean, optional. With `true`, a server that never checked
  in is deleted too, aged from its registration. By default it stays.
* `unit_id`: Integer, optional. The business unit to delete in. Without it, the global
  URL reaches every unit. See [Business units](#business-units).

**It deletes only servers on a key that lists the `kernel` product, or no product at all.**
Only those servers send check-ins. A server on another key, or whose key is gone, stays,
because its silence doesn't mean it is gone. So the endpoint can delete fewer servers than
`GET /admin/api/servers` lists for the same `checkin_age`.

**Response:**

Response contains number of deleted servers.

```json
{
    "result": 1200
}
```

For example:

```
curl --user admin:admin-password -X DELETE https://eportal.corp.com/admin/api/servers?checkin_age=15
```

## Create/modify feed

**POST /admin/api/feeds/**

If feed already exists request modifies it.

Needs an Administrator or a Unit Administrator.

**Query string/Form/JSON parameters:**

* `name`: String, required. Name of created or modified feed.
* `auto`: Boolean, optional. Sets auto-update property. Default is false.
* `deploy_after`: Integer, optional. Sets delayed period in hours. Default is 0 (not delayed).
* `channel`: String, optional. Sets patchset channel to use. Default is `default`.
  Available channels:
  - `default`: stable patches.
  - `test`: testing patches.

**Response:**

```json
{
  "result": {
    "name": "test-feed",
    "auto": true,
    "deploy_after": 0
  }
}
```

**Example:**

```
curl -X POST -u admin -d name=test-feed -d auto=true https://eportal.corp.com/admin/api/feeds/
```

## List feeds

**GET /admin/api/feeds/**

Returns list of existing feeds. Take note: `main` feed is alway present
and couldn't be modified.

Any user can call it, a Viewer included.

**Response:**

```json
{
  "result": [
    {
      "auto": false,
      "deploy_after": 0,
      "name": "feed-name"
    },
    ...
  ]
}
```

**Example:**

```
curl -u admin https://eportal.corp.com/admin/api/feeds/
```

## Delete feed

**DELETE /admin/api/feeds/:feed-name**

Needs an Administrator or a Unit Administrator.

**Response:**

```json
{
  "result": 1  // number of deleted records, 0 if there is no such feed.
}
```

**Example:**

```
curl -X DELETE -u admin https://eportal.corp.com/admin/api/feeds/test-feed
```

## Create/modify registration key

**POST /admin/api/keys/**

If key already exists request modifies it.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Query string/Form/JSON parameters:**

* `key`: String, optional. Name of created or modified key. If it's empty
  random key is generated.
* `feed`: String, optional. Name of attached feed. `main` by default. A feed that doesn't
  exist in the key's unit gets `400` `{"error": "invalid-feed-name"}`.
* `note`: String, optional. Description of the key.
* `server_limit`: Integer, optional. The most servers the key registers. A registration
  past it gets `key-limit-reached`. `0`, the default, means no limit.
* `product`: String, optional. A product the key's servers get: `kernel`, `libcare`,
  `qemu` or `tuxcare-esu`. Repeat it for several. A key that names none gets `kernel`,
  `libcare` and `qemu`, and `products` reads `null`. An unknown product gets `400`.
* `enabled`: Boolean, optional. `false` disables the key and `true` enables it. Without
  it, the key keeps its state.
* `unit_id`: Integer, optional. The business unit to write the key in. Without it, the
  global URL writes in the default unit. See [Business units](#business-units).

**Each call writes the key's `server_limit` and products, so an update must send both
again.** Without `server_limit`, the key's limit becomes `0`, no limit. Without `product`,
the key names no products and gets the default ones. `feed`, `note` and `enabled` keep
their values when you leave them out.

**A disabled key refuses new registrations, and its servers get no patches until you
enable it again.** Its servers stay registered. A registration with a disabled key gets
`400` `{"error": "invalid-key"}`, as with a key that doesn't exist.

**Response:**

The key as stored. An answer to a request that sends `enabled` adds the key's `enabled`.

```json
{
  "result": {
    "key": "web-prod",
    "server_limit": 50,
    "note": "Web servers",
    "feed": "main",
    "products": null,
    "enabled": false
  }
}
```

**Example:**

Disable the key `web-prod`, which has a limit of 50 servers and names no products. The
request sends `server_limit` again, and sends no `product`, to keep both as they are:

```
curl -X POST -u admin:<password> -d key=web-prod -d server_limit=50 -d enabled=false https://eportal.example.com/admin/api/keys/
```

## List keys

**GET /admin/api/keys/**

Returns the keys, sorted by name.

Any user can call it, a Viewer included.

**Query string parameters:**

* `with_enabled`: Boolean, optional. With `true`, each key carries `enabled`, `false`
  for a disabled key.
* `unit_id`: Integer, optional. The business unit to list. Without it, the global URL
  lists every unit's keys. See [Business units](#business-units).

**Response:**

```json
{
  "result": [
    {
      "key": "web-dev",
      "server_limit": 0,
      "note": "Test lab",
      "feed": "test",
      "products": null,
      "enabled": true
    },
    {
      "key": "web-legacy",
      "server_limit": 0,
      "note": "Retired datacenter",
      "feed": "main",
      "products": null,
      "enabled": false
    },
    ...
  ]
}
```

**Example:**

```
curl -u admin:<password> 'https://eportal.example.com/admin/api/keys/?with_enabled=true'
```

## Delete key

**DELETE /admin/api/keys/:key**

Deletes a key. A key with registered servers has to say what happens to them.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Query string parameters:**

* `delete_servers`: Boolean, optional. With `true`, the key's servers are deleted with it.
* `migrate_servers_to`: String, optional. A key of the same unit to move the servers to.
* `unit_id`: Integer, optional. The business unit to delete in. Without it, the global
  URL finds the key in any unit, since a key name is unique across units. See
  [Business units](#business-units).

**A key that still has servers is not deleted without `delete_servers` or
`migrate_servers_to`.** The answer is `409`, and `refusal` names the reason for a script to
branch on:

```json
{
  "error": "Key \"web-prod\" still has 3 servers. Pass delete_servers=true, or migrate_servers_to=<key>.",
  "refusal": "no-disposition"
}
```

| Status | `refusal` | When |
|---|---|---|
| `409` | `no-disposition` | The key has servers, and the request sends neither parameter. |
| `400` | `contradictory` | The request sends both parameters. |
| `404` | `target-gone` | `migrate_servers_to` names a key that doesn't exist. |
| `409` | `target-is-source` | `migrate_servers_to` names the key being deleted. |
| `409` | `target-other-unit` | `migrate_servers_to` names a key of another unit. Only at the global URL without `unit_id`: elsewhere, another unit's key gets `404` `target-gone`. |
| `409` | `target-over-limit` | The servers would take the target key past its `server_limit`. |

**Response:**

```json
{
  "result": 1  // number of deleted records, 0 if there is no such key.
}
```

**Example:**

Delete the key `web-test` and move its servers to `web-prod`:

```
curl -X DELETE -u admin:<password> 'https://eportal.example.com/admin/api/keys/web-test?migrate_servers_to=web-prod'
```

## List patchsets

**GET /admin/api/patchsets/**

Endpoint lists available patchsets for a specified feed and product, optionally filtered by distribution(s). The distro filter narrows results to only those patchsets that apply to the specified distributions.
If no distro is provided, patchsets for all available distributions are returned. Results are sorted by patchset name.

Any user can call it, a Viewer included.

**Query string parameters:**

* `feed`: String, optional. Name of the feed to list patchsets for. `main` by default. A
  feed that doesn't exist gets `400` `{"error": "invalid-feed-name"}`.
* `product`: String, optional. Possible values are: `kernel`, `user`, `qemu`.
  Selects a patchstore for a specified product. `kernel` by default. Any other value gets
  `400`.
* `distro`:	String (multi), optional.	Filters results by one or more Linux distributions. Can be passed multiple times, e.g., `?distro=centos7&distro=almalinux8`.
* `unit_id`: Integer, optional. The business unit whose feed to read. Without it, the
  global URL reads the default unit. See [Business units](#business-units).

**Response:**

```json
{
  "result": [
    {
      "patchset": "patchset-name",
      "status": "enabled", // see the list below
      "distros": ["distro-1", "distro-2"]
    },
    ...
  ]
}
```

`status` is the patchset's state in the feed, as the feed's column on the
patchset lists under **Operate** shows it:

* `enabled`: deployed to the feed and enabled. The feed's servers get its patches, also
  when the feed's channel no longer lists it.
* `disabled`: deployed to the feed and held disabled. "Enable all up to" and auto-updates
  pass it over, and only `enable` turns it on.
* `undeployed`: downloaded, and not on this feed. Nothing holds it off.
* `not-downloaded`: the feed's channel lists it, and this ePortal hasn't downloaded it.
  `enable` downloads it.
* `enabled-later`: not served yet. The feed's auto-update enables it once the feed's
  delay is over.
* `not-available`: the feed's channel doesn't list it, and the feed doesn't have it. It
  can't be enabled.
* `blocked`: the patch source blocks it on the feed's channel. The next auto-update
  disables it if it is enabled.

The patchset lists under **Operate** hide a patchset that is unavailable on every feed. The
API always lists it.

**Example:**

```
curl -u admin:<password> 'https://eportal.example.com/admin/api/patchsets/?feed=main&product=kernel&distro=almalinux8'
```

## Manage patchsets

**POST /admin/api/patchsets/manage**

Enables, disables or undeploys a patchset on one or more feeds.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Query string or form parameters:**

* `patchset`: String, required. Name of the patchset to operate on.
* `feed`: String, required. Name of the feed to operate on. Can be specified
  multiple times. `all` means every feed of the unit. A request without `feed` gets
  `400` `invalid-patchset`.
* `action`: String, requred. Operartion to perform:
  - `enable`: enable specified patchset.
  - `disable`: disable specified patchset.
  - `enable-upto`: enable every patchset up to and including this one. Patchsets held
    disabled in the feed stay disabled.
  - `undeploy-downto`: undeploy every patchset from the newest that the feed's channel
    lists down to and including this one.
  - `disable-downto`: disable every enabled patchset from the newest that the feed's
    channel lists down to and including this one.
* `product`: String, optional. Possible values are: `kernel`, `user`, `qemu`.
  Selects a patchstore for a specified product. `kernel` by default.
* `unit_id`: Integer, optional. The business unit whose feeds to change. Without it, the
  global URL changes the default unit's feeds. See [Business units](#business-units).

**What the request does depends on what the patch source offers on each feed's
channel:**

* **An enable skips a feed whose channel blocks the patchset.** If the patch source
  blocks it on every feed the request names, the request gets `400` and changes nothing.
* **An `enable`, `enable-upto` or `disable-downto` on a feed whose channel doesn't list
  the patchset gets `400`, and changes nothing.** With `feed=all`, such a feed is skipped
  instead, as long as another feed lists the patchset.
* **A `disable` or an undeploy keeps every feed it names, blocked ones included, as long
  as one of them lists the patchset.** Taking a patchset away is what a block asks for.
* **While the patch source can't be reached, the request reads the patchsets this ePortal
  already has,** as the patchset lists under **Operate** do. Then any patchset this ePortal
  holds counts as listed, on any feed the request names.

**A `disable`, `undeploy-downto` or `disable-downto` is done when the answer comes.** It
first waits for a deploy running on the node to finish. An `enable` or `enable-upto` is
queued, and the answer comes at once.

**Response:**

```json
{
  "result": "ok"
}
```

**Errors:**

All of these get `400` and change nothing:

| `error` | When |
|---|---|
| `Invalid parameters` | `action` or `product` has a value outside the lists above. |
| `invalid-feed-name` | A feed doesn't exist. `details` lists the unknown feeds. |
| `invalid-patchset` | The patchset doesn't exist on the named feeds' channels, or the patch source doesn't offer it on a feed's channel. `details` says why. |
| `invalid-action` | `enable-upto` names a patchset deployed from an archive, which no patch source lists. |

For example, a patchset that no channel of the named feeds lists:

```json
{
  "error": "invalid-patchset",
  "details": "Patchset 'K99999999_01' does not exist"
}
```

**Example:**

Enable libcare patchset `U20200506_01` in `main` and `test-feed` feeds:

```
curl -X POST -u admin 'https://eportal.corp.com/admin/api/patchsets/manage?patchset=U20200506_01&feed=main&feed=test-feed&product=user&action=enable'
```

## List users

**GET /admin/api/users/**

Returns list of existing users.

Any user can call it, a Viewer included.

**Response:**

```json
{
  "result": [
    {
      "id": 1,
      "username": "test",
      "description": "test user",
      "readonly": false
    },
    ...
  ]
}
```

**Example:**

```
curl -u admin https://eportal.corp.com/admin/api/users/
```

## Set tags

**POST /admin/api/set_tags**

Replaces a server's tags with the ones you send.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Form or JSON body parameters:**

* `server_id`: String, required. ID of the server to attach tags.
* `tags`: String, optional. The tags, separated by `;`, each as `name` or `name:value`.
  Without it, the request removes all the server's tags.

A tag name that doesn't exist yet is created in the server's unit. Unlike
[Create/rename tag](#createrename-tag), `set_tags` doesn't check the name's
characters.

Send the parameters in the request body, as a form or as JSON with the header
`Content-Type: application/json`. ePortal doesn't read them from the query string.

**Response:**

```json
{
  "result": "ok"
}
```

A server that doesn't exist gets `400`
`{"error": "NoSuchServer", "details": "Server '<id>' - doesn't exist."}`.

**Example:**

Assign tags `test` and `stage` to server with id `test-centos`

```
curl -X POST -u admin:<password> -d server_id=test-centos -d 'tags=test;stage' https://eportal.example.com/admin/api/set_tags
```

## List tags

**GET /admin/api/tags**

Lists the server tags, sorted by business unit and then by name.

Any user can call it, a Viewer included.

**Query string parameters:**

* `name`: String, optional. Return tags whose name contains this text, ignoring case.
  It takes letters, digits, `_`, `+` and `-`.
* `unit_id`: Integer, optional. The business unit to list. Without it, the global URL
  lists every unit's tags. See [Business units](#business-units).
* `limit`: Integer, optional. The most tags to return. `0`, the default, returns every
  tag.
* `offset`: Integer, optional. How many tags to skip.

**Response:**

`count` is the number of tags that match, whatever `limit` and `offset` you send, when
`limit` is above 0.

```json
{
  "count": 7,
  "result": [
    {"tag_id": 5, "unit_id": 2, "name": "env"},
    {"tag_id": 9, "unit_id": 3, "name": "env"}
  ],
  "limit": 2,
  "offset": 1
}
```

**Example:**

```
curl -u admin:<password> 'https://eportal.example.com/admin/api/tags?name=env&limit=2&offset=1'
```

## Create/rename tag

**POST /admin/api/tags**

Creates a tag, or renames one when you send its `tag_id`.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Form or JSON body parameters:**

* `name`: String, required. The tag's name: letters, digits, `_`, `+` and `-`. Any other
  character, such as `:` or a space, gets `400`.
* `tag_id`: Integer, optional. The tag to rename. Without it, the request creates a tag.
* `unit_id`: Integer, optional. The business unit to create the tag in. Without it, the
  global URL creates the tag in the default unit, and renames a tag of any unit. See
  [Business units](#business-units).

**Response:**

The tag as stored, not wrapped in `result`:

```json
{"tag_id": 29, "unit_id": 0, "name": "web"}
```

| Status | `error` | When |
|---|---|---|
| `409` | `tag-exists` | On create, the unit already has a tag with this name. |
| `404` | `non-existent-tag` | `tag_id` names no tag in the units the request reaches. |

**Example:**

```
curl -X POST -u admin:<password> -d name=web https://eportal.example.com/admin/api/tags
```

## Delete tag

**DELETE /admin/api/tags/:tag_id**

Deletes a tag and removes it from every server. The servers stay.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Query string parameters:**

* `unit_id`: Integer, optional. The business unit to delete in. Without it, the global
  URL finds the tag in any unit. See [Business units](#business-units).

**Response:**

```json
{
  "result": 1  // number of deleted tags, 0 if there is no such tag.
}
```

**Example:**

```
curl -X DELETE -u admin:<password> https://eportal.example.com/admin/api/tags/29
```

## Tag/untag servers

**POST /admin/api/tags/:tag_id/servers**
**DELETE /admin/api/tags/:tag_id/servers**

`POST` puts a tag on servers, and `DELETE` takes it off. The servers' other tags stay as
they are.

Needs an Administrator, a Unit Administrator or a Unit Patch Manager.

**Form or JSON body parameters:**

* `servers`: String, required. A server ID. Repeat it for up to 100 servers, or send a
  JSON list.
* `tag_value`: String, optional, `POST` only. The tag's value on these servers, such as
  `prod` for `env:prod`. It takes letters, digits, `_`, `+` and `-`. Without it, the tag
  has no value. A server that already has the tag gets the new value.
* `unit_id`: Integer, optional. The business unit of the tag. Without it, the global URL
  finds the tag in any unit. See [Business units](#business-units).

**A tag goes only on servers of its own unit.** A server of another unit, or an ID that
names no server, is skipped.

**Response:**

`result` is the number of servers tagged or untagged.

```json
{
  "result": 2
}
```

A `tag_id` that names no tag in the units the request reaches gets `404`
`{"error": "non-existent-tag"}`.

**Example:**

Tag two servers `env:prod`, where `env` is the tag with ID 29:

```
curl -X POST -u admin:<password> -d servers=00gOLsYztehhsmLD -d servers=09vxXYTa5SJvWKZW -d tag_value=prod https://eportal.example.com/admin/api/tags/29/servers
```

## List settings

**GET /admin/api/settings**

Lists every setting, with its current value and where the value comes from. It is the
data the **Configure › System › Configuration** page shows.

Needs an Administrator. With business units, only at the global URL: a unit's URL gets
`403` `{"error": "forbidden"}`. The same holds for every settings endpoint.

**Response:**

```json
{
  "result": [
    {
      "name": "SERVER_SILENT_AFTER_DAYS",
      "section": "Interface",
      "value": 30,
      "is_secret": false,
      "source": "default",
      "source_text": "Default",
      "stored_by": null,
      "stored_via": null,
      "stored_at": null,
      "applies_after_restart": false
    },
    {
      "name": "USE_BROWSER_TIMEZONE_FOR_UI",
      "section": "Interface",
      "value": true,
      "is_secret": false,
      "source": "stored",
      "source_text": "Set in the UI",
      "stored_by": "admin",
      "stored_via": "ui",
      "stored_at": "2026-12-16T09:01:24.228926+00:00",
      "applies_after_restart": true
    },
    ...
  ]
}
```

* `value`: the value in the setting's type: a number, `true` or `false`, text, a list, or
  `null` where it is unset. A secret's value shows as `**********`, a URL shows with its
  user and password masked, and an unset secret is empty.
* `source`: `stored` for a value stored in the database, `default`, `derived` for a value
  computed from other settings, or the file or environment variable that sets it.
* `source_text`: the same, as the Configuration page words it.
* `stored_by`, `stored_via`, `stored_at`: who stored the value, how (`ui`, `cli` or
  `api`) and when. `null` where nothing is stored.
* `applies_after_restart`: `true` where a changed value takes effect only after
  ePortal restarts.

**Example:**

```
curl -u admin:<password> https://eportal.example.com/admin/api/settings
```

## Get setting

**GET /admin/api/settings/:name**

Returns one setting, in the same form as [List settings](#list-settings) under `result`.
A name that names no setting gets `404`.

```
curl -u admin:<password> https://eportal.example.com/admin/api/settings/NO_SUCH_SETTING
{"error": "unknown-setting", "details": "NO_SUCH_SETTING is no setting"}
```

## Change setting

**PUT /admin/api/settings/:name**

Stores a setting's value in the database. It applies on every node, over the value in each
node's files. It works on SQLite as well as on PostgreSQL.

**JSON body parameters:**

* `value`: Required. The new value, in the setting's type: `30`, `true`, `"text"` or a
  list.
* `take_over`: Boolean, optional. Send `true` to store a setting that this node's files
  or environment set. See below.

**The settings that ePortal needs before it opens the database, and the ones that describe
one node, stay in each node's files.** They are the sections "Needed before the database
opens" and "Describes the node" in the list. A write to one of them gets `404`
`unknown-setting`.

A setting in a group, such as the patch source's, is stored with the rest of its group.

**Response:**

The answer lists the settings whose stored value changed, and the nodes that must restart
to take a change that applies after a restart:

```json
{"result":{"awaiting_restart":[],"changed":["DOCTOR_REPORT_RETENTION_PERIOD"],"pending_settings":[]}}
```

* `changed`: the settings whose stored value changed. Empty when the value was already
  stored.
* `awaiting_restart`: the hostnames of the nodes that started before the last change
  that applies after a restart.
* `pending_settings`: for each of those nodes, `host` and the `settings` it waits for.

| Status | `error` | When |
|---|---|---|
| `400` | `refused-value` | The value doesn't fit the setting's type, or is the mask `**********`. `details` says why. |
| `404` | `unknown-setting` | No setting has this name, or the setting stays in the files. |
| `409` | `takes-over-files` | This node's files or environment set the setting, and the request didn't send `"take_over": true`. `files` names them. |

**Example:**

Keep doctor reports for 14 days:

```
curl -X PUT -u admin:<password> -H 'Content-Type: application/json' -d '{"value": 1209600}' https://eportal.example.com/admin/api/settings/DOCTOR_REPORT_RETENTION_PERIOD
```

## Reset setting

**DELETE /admin/api/settings/:name**

Removes a setting's stored value, so each node reads the setting from its files again, or
uses the default. A setting in a group goes back with its whole group.

The answer has the same form as [Change setting](#change-setting). A setting with no stored
value gets `404` `{"error": "nothing-stored", "details": "nothing is stored for <name>"}`.

**Example:**

```
curl -X DELETE -u admin:<password> https://eportal.example.com/admin/api/settings/DOCTOR_REPORT_RETENTION_PERIOD
```

## Configuration manager integration

### Ansible playbook

Integrating ePortal API access with Ansible is now possible. Rather than calling the kernelcare agent to perform tasks, it is possible to replace it with direct calls to ePortal to achieve the same results.

Unregister KernelCare agent through API playbook:

```json
- hosts: kernelcare
  vars:
    eportal_srv: http://eportal.address.here[:port if needed]

  tasks:
    - name: unregister kernelcare agent through API
      uri:
        url: "{{ eportal_srv }}/admin/api/delete_server?ip={{ ansible_default_ipv4.address|default(ansible_all_ipv4_addresses[0]) }}"
        method: POST
        user: your-api-user
        password: your-api-user-password
        force_basic_auth: yes
```

Example:

```json
- hosts: kernelcare
  vars:
    eportal_srv: http://192.168.246.110

  tasks:
    - name: unregister kernelcare agent through API
      uri:
        url: "{{ eportal_srv }}/admin/api/delete_server?ip={{ ansible_default_ipv4.address|default(ansible_all_ipv4_addresses[0]) }}"
        method: POST
        user: api-user
        password: dummy
        force_basic_auth: yes
```

Example of server tagging:

```json
- hosts: kernelcare
  vars:
    eportal_srv: http://192.168.246.110
    eportal_tags: 'staging;location:Boston'
  tasks:
    - name: get systemid content
      slurp:
        src: /etc/sysconfig/kcare/systemid
      register: systemid_file

    - name: set server_id
      set_fact:
        eportal_server_id: "{{ systemid_file.content | b64decode | trim | regex_replace('^server_id=(\\w+)$', '\\1') }}"

    - name: set server tags using ePortal API
      uri:
        url: '{{ eportal_srv }}/admin/api/set_tags'
        method: POST
        headers:
          X-Api-Key: '{{ lookup("env", "EPORTAL_API_TOKEN") }}'
        body_format: form-urlencoded
        body:
          server_id: '{{eportal_server_id }}'
          tags: '{{ eportal_tags }}'
```

Ad hoc run with:

```
ansible-playbook -u ansible  ./kernelcare.yml
```

This can be called during machine tear down to properly remove the server from ePortal.

### Chef recipe

Having tighter integration with automation tools like Chef has always been a goal for KernelCare and related tools like ePortal. The following recipe demonstrates how to use the delete_server api to correctly remove a server from ePortal during tear down, and can be integrated with your other recipes to avoid manual operations.

Unregister KernelCare agent through API recipe:

```json
eportal_url = "EPORTAL URL"
eportal_user = "EPORTAL API USER NAME"
eportal_password = "EPORTAL API USER PASSWORD"

# the ip to unregister can be pulled automatically from the system where the recipe is applied, or specified manually (by replacing the following line with a simple assignment)
ip_to_unregister = "#{node['network']['interfaces'][node['network']['default_interface']]['addresses'].select{|k,v| v['family'] == "inet"}.keys.first}"


http_request "kernelcare-unregister-api" do
  url "#{eportal_url}/admin/api/delete_server?ip=#{ip_to_unregister}"
  action :post
  headers({'AUTHORIZATION' => "Basic #{
    Base64.encode64("#{eportal_user}:#{eportal_password}")}",
  })
end
```

Example (kernelcare-unregister-api.rb):

```json
eportal_url = "http://192.168.246.110"
eportal_user = "api-user"
eportal_password = "dummy"

ip_to_unregister = "#{node['network']['interfaces'][node['network']['default_interface']]['addresses'].select{|k,v| v['family'] == "inet"}.keys.first}"

http_request "kernelcare-unregister-api" do
  url "#{eportal_url}/admin/api/delete_server?ip=#{ip_to_unregister}"
  action :post
  headers({'AUTHORIZATION' => "Basic #{
    Base64.encode64("#{eportal_user}:#{eportal_password}")}",
  })
end
```

Example of server tagging (kernelcare-tag-server.rb):

```json
eportal_url = "http://192.168.246.110"
eportal_api_key = "Lgk5-qWeBypejSEc6nYmalGbv11Kh_OyWi2_vigrTro"
tags = "staging;location:Boston"

ruby_block 'get-server-id' do
  block do
    node.run_state['server_id'] = File::read('/etc/sysconfig/kcare/systemid').gsub(/server_id=(\w+)\s*/, '\1')
  end
  action :run
end

http_request 'kernelcare-set-server-tags' do
  url "#{eportal_url}/admin/api/set_tags"
  action :post
  message lazy {{'server_id' => "#{node.run_state['server_id']}", 'tags' => tags}.to_json}
  headers({'X-Api-Key' => eportal_api_key, 'Content-Type' => 'application/json'})
end
```

Ad hoc run with:

```
chef-apply kernelcare-unregister-api.rb
```

Output:

```json
Recipe: (chef-apply cookbook)::(chef-apply recipe)
  * http_request[kernelcare-unregister-api] action post
    - http_request[kernelcare-unregister-api] POST to http://192.168.246.110/admin/api/delete_server?ip=192.168.246.40
```

This can be called during machine tear down to properly remove the server from ePortal.

### Puppet task

Puppet provides the framework to run tasks on target systems. The following is a bash script that can run as such a task and demonstrates how to use the delete_server api to correctly remove a server from ePortal during tear down. It can be integrated with your other removal scripts or tasks to avoid manual operations.

Unregister KernelCare agent through API call:

```
#!/bin/bash

EPORTAL_API_USERNAME=<your ePortal api user name>
EPORTAL_API_PASSWORD=<your ePortal api user password>
EPORTAL_URL='your ePortal URL'

#this is taken from the primary ip in the system. If awk is available, it is used, but a fallback using other common tools is also provided
if hash awk 2>/dev/null; then
        IP_TO_UNREGISTER=`ip route get 1 | awk '{print $(NF-2);exit}'`     # using awk
else
        IP_TO_UNREGISTER=`ip route get 1 | cut -f 3 -d" "| head -1`        # simpler alternative for when awk is not available
fi

curl -kL -u "${EPORTAL_API_PASSWORD}"':'"${EPORTAL_API_PASSWORD}" -X POST "${EPORTAL_URL}"'/admin/api/delete_server?ip='"${IP_TO_UNREGISTER}"
```

Example (unregister_server.sh):

```
#!/bin/bash

EPORTAL_API_USERNAME=admin
EPORTAL_API_PASSWORD=admin
EPORTAL_URL='http://192.168.246.110'

#this is taken from the primary ip in the system. If you want to pick a different one, adjust the next line.
if hash awk 2>/dev/null; then
        IP_TO_UNREGISTER=`ip route get 1 | awk '{print $(NF-2);exit}'`     # using awk
else
        IP_TO_UNREGISTER=`ip route get 1 | cut -f 3 -d" "| head -1`        # simpler alternative for when awk is not available
fi

curl -kL -u "${EPORTAL_API_PASSWORD}"':'"${EPORTAL_API_PASSWORD}" -X POST "${EPORTAL_URL}"'/admin/api/delete_server?ip='"${IP_TO_UNREGISTER}"
```

Example of server tagging (tag_server.sh)

```
#!/bin/bash

EPORTAL_URL='http://192.168.246.110'
EPORTAL_TAGS='staging;location:Boston'
EPORTAL_API_KEY='Lgk5-qWeBypejSEc6nYmalGbv11Kh_OyWi2_vigrTro'

EPORTAL_SERVER_ID=$( grep -oP 'server_id=\K(.+)' /etc/sysconfig/kcare/systemid )

curl -kL -H "X-Api-Key: ${EPORTAL_API_KEY}" --data-urlencode "server_id=${EPORTAL_SERVER_ID}" --data-urlencode "tags=${EPORTAL_TAGS}" "${EPORTAL_URL}/admin/api/set_tags"
```

### Puppet Plan

If you prefer to have a plan rather than a task, then you can create one from this script with the following steps:

* Create a new directory called `eportal_puppet`
* Inside this directory, create a bolt project:
  ```
  bolt project init
  ```
* Create a scripts directory inside it
* Place the script above inside of it (call it `unregister_server.sh`)
* Create the bolt plan using:
  ```
  bolt plan new eportal_puppet::unregister_server --script eportal_puppet/scripts/unregister_server.sh
  ```
* Now your plan is ready and can be called directly with:
  ```
  bolt plan run eportal_puppet:unregister_server -t <TARGETS>
  ```

Ad hoc run example with:

```
bolt plan run eportal_puppet::unregister_server -t 192.168.246.110
```

This can be called during machine tear down to properly remove the server from ePortal.

## Related Pages

<RelatedPages>

* ![](/images/box.webp) [ePortal](/eportal/) — KernelCare patch management, on-premises or in the cloud
* ![](/images/bolt.webp) [KernelCare](/live-patching-services/) — Live patches for the Linux kernel

</RelatedPages>
