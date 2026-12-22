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

Filters servers on various criteria, iterate through list and get
server counts.

Requires basic authorization with read only user permissions.

**Query string parameters:**

* `hostname`: String, optional. Return servers with a hostname like value. Value can
  contain `%` placeholder to match any string.
* `ip`: String, optional. Return servers with IP like value. Value can
  contain `%` placeholder to match any string.
* `service_id`: String, optional. Return a single server with the service ID
  equal to the provided value.
* `feed`: String, optional. Return servers attached to feed. Use `main`
  for default feed.
* `key`: String, optional. Return servers registered to key.
* `registered_age`: Integer, optional. Return servers registered more than
  `registered_age` days ago. If `registered_age` is negative then return
  servers registered less or equal -`registered_age` days ago. For example:
  `registered_age=-3` means to return servers registered 3 or less days ago.
  Hours can be specified by adding `h` suffix: `registered_age=4h` selects
  servers registered more than 4 hours ago.
* `checkin_age`: Integer, optional. Return servers sent check-in more than
  `checkin_age` days ago. For negative values see `registered_age`.
* `updated_age`: Integer, optional. Return servers loaded patches more than
  `updated_age` days ago. For negative values see `registered_age`.
* `is_updated`: Boolean, optional. If `true` then return servers updated to latest
  available patches. If `false` return servers without latest patches.
* `limit`: Integer, optional. Limit result to a specified number of entries. By
  default `limit` is 10.
* `offset`: Integer, optional. Set result to a specified offset. `limit` and
  `offset` can be used to iterate through result.
* `only_count`: Boolean, optional. Return server count only.
* `tag`: String, optional. Adds filter by server tag. E.g `tag=env:test` or `tag=ubuntu`.

**Response:**

```json
{
    "count": 42,
    "limit": 10,
    "offset": 0,
    "result": [
        {
            "id": "99c97tz44uKX13b5",
            "ip": "10.51.16.72",
            "hostname": "localhost.localdomain",
            "key": "some-key",
            "feed": "main",
            "registered": "2021-04-08 16:43:23.907671",
            "checkin": "2021-07-12 17:35:56.065077",
            "updated": "2021-06-01 16:37:03.000000",
            "euname": "3.10.0-1160.25.1.el7",        // effective kernel version
            "release": "3.10.0-957.5.1.el7.x86_64",  // installed kernel version
            "kernel_id": "9647204d2708cad906a75944ee56ac68fc5b5704",
            "patch_level": 49,
            "patch_type": "default",
            "tags": null,
            "uptime": 6394092,
            "version": "#1 SMP Fri Feb 1 14:54:57 UTC 2019",
            "virt": "kvm",
            "kcare_version": "2.44-2",
            "distro": "CentOS Linux",
            "distro_version": "7.6.1810",
            "machine": "x86_64",
            "processor": "x86_64"
        },
        ...
    ]
}
```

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

Removes registered servers by IP, hostname or server_id

Requires basic authorization with admin user permissions.

**Query string parameters:**

* `hostname`: String, optional. Server's hostname to delete.
* `ip`: String, optional. Server's IP to delete.
* `server_id`: String, optional. Server's id to delete.

Endpoint requires at least one parameter `hostname`, `ip` or `server_id`.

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

Removes registered servers by the latest check-in age.

Requires basic authorization with admin user permissions.

**Query string parameters:**

* `checkin_age`: Integer, required, greater or equal 1. Delete servers that sent latest check-in more than `checkin_age` days ago.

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

Requires write permissions and accepts basic authorization.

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

Requires read permissions and accepts basic authorization.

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

Requires write permissions and accepts basic authorization.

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

Requires write permissions and accepts basic authorization.

**Query string/Form/JSON parameters:**

* `key`: String, optional. Name of created or modified key. If it's empty
  random key is generated.
* `feed`: String, optional. Name of attached feed. `main` by default.
* `note`: String, optional. Description of the key.
* `server_limit`: Integer, optional. Advisory limit of a maximum number of hosts
  one can register on the key.

**Response:**

```json
{
  "result": {
    "key": "key",
    "feed": "feed-name",
    "note": "some-note",
    "server_limit": 0
  }
}
```

**Example:**

```
curl -X POST -u admin -d key=test-key -d feed=test-feed https://eportal.corp.com/admin/api/keys/
```

## List keys

**GET /admin/api/keys/**

Returns list of existing keys.

Requires read permissions and accepts basic authorization.

**Response:**

```json
{
  "result": [
    {
      "key": "test",
      "feed": "main",
      "note": null,
      "server_limit": 0
    },
    ...
  ]
}
```

**Example:**

```
curl -u admin https://eportal.corp.com/admin/api/keys/
```

## Delete key

**DELETE /admin/api/keys/:key**

Requires write permissions and accepts basic authorization.

**Response:**

```json
{
  "result": 1  // number of deleted records, 0 if there is no such key.
}
```

**Example:**

```
curl -X DELETE -u admin https://eportal.corp.com/admin/api/keys/test-key
```

## List patchsets

**GET /admin/api/patchsets/**

Endpoint lists available patchsets for a specified feed and product, optionally filtered by distribution(s). The distro filter narrows results to only those patchsets that apply to the specified distributions.
If no distro is provided, patchsets for all available distributions are returned. Results are returned from oldest to newest patchsets.

Requires read permissions and accepts basic authorization.

**Query string parameters:**

* `feed`: String, optional. Name of the feed to list patchsets for. `main` by default.
* `product`: String, optional. Possible values are: `kernel`, `user`, `qemu`, `db`.
  Selects a patchstore for a specified product. `kernel` by default.
* `distro`:	String (multi), optional.	Filters results by one or more Linux distributions. Can be passed multiple times, e.g., `?distro=centos7&distro=almalinux8`.

**Response:**

```json
{
  "result": [
    {
      "patchset": "patchset-name",
      "status": "enabled", // possible values are: enabled, disabled, not-downloaded, undeployed
      "distros": ["distro-1", "distro-2"]
    },
    ...
  ]
}
```

**Example:**

```
curl -u admin 'https://eportal.corp.com/admin/api/patchsets/?feed=main&product=kernel&distro=almalinux8'
```

## Manage patchsets

**POST /admin/api/patchsets/manage**

Allows to perform deploy actions on the patchsets.

Requires write permissions and accepts basic authorization.

**Query string parameters:**

* `patchset`: String, required. Name of the patchset to operate on.
* `feed`: String, required. Name of the feed to operate on. Can be specified
  multiple times.
* `action`: String, requred. Operartion to perform:
  - `enable`: enable specified patchset.
  - `disable`: disable specified patchset.
  - `enable-upto`: enable all patchset up to (older than) specified.
  - `undeploy-downto`: undeploy all patchsets down to (newer than) specified.
* `product`: String, optional. Possible values are: `kernel`, `user`, `qemu`, `db`.
  Selects a patchstore for a specified product. `kernel` by default.

**Response:**

```json
{
  "result": "ok"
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

Requires read permissions and accepts basic authorization.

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

Allows assign tags to server

Requires write permissions and accepts basic authorization.

**Query string parameters:**

* `server_id`: String, required. ID of the server to attach tags.
* `tags`: String, optional. String with semicolon divided tags. If the parameter is not presented, all tags will be removed

These parameters can also be provided in the JSON body with the header `Content-Type: application/json`

**Response:**

```json
{
  "result": "ok"
}
```

**Example:**

Assign tags `test` and `stage` to server with id `test-centos`

```
curl -X POST -u admin 'https://eportal.corp.com/admin/api/set_tags?server_id=test-centos&tags=test;stage'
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
