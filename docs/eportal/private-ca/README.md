# ePortal with a Private CA Certificate

ePortal works with a certificate from your private CA as it is: no TuxCare-side change and no ePortal upgrade. TuxCare never connects to your ePortal, so only your own servers need to trust your root CA.

The steps below are for ePortal installed from the RPM or DEB package. If ePortal runs in the [Docker image](/eportal/#docker-image), read [ePortal in Docker](#eportal-in-docker) first: you mount the certificate into the container, and step 4 changes.

Replace `eportal.example.com` below with the hostname your servers use for ePortal: the host in `PATCH_SERVER=` in `/etc/sysconfig/kcare/kcare.conf`. Keep that hostname unchanged so registered servers keep working.

## 1. Create the Key and CSR on the ePortal Server

```text
# mkdir -p /etc/nginx/ssl && chmod 700 /etc/nginx/ssl && cd /etc/nginx/ssl
# openssl req -new -newkey rsa:2048 -nodes -keyout eportal.key -out eportal.csr \
    -subj "/CN=eportal.example.com" -addext "subjectAltName=DNS:eportal.example.com"
# chmod 600 eportal.key
```

On CentOS 7, OpenSSL is too old for `-addext`. Create the key and CSR on a host with OpenSSL 1.1.1 or later and copy both here, or pass the Subject Alternative Name in a `-config` file.

If `PATCH_SERVER` holds an IP address, not a hostname, request an `IP:<address>` Subject Alternative Name instead. Or move the servers to a hostname in step 5.

Send `eportal.csr` to your certificate team. The certificate must be a TLS server certificate (`serverAuth`) with the hostname in the Subject Alternative Name. The key must stay unencrypted.

## 2. Build the Chain File

Your certificate team returns three files in PEM format. This page calls them `eportal.crt` (the server certificate), `intermediate.crt` and `root-ca.crt`. Put them in `/etc/nginx/ssl` on the ePortal server, then build the chain: the server certificate first, then the intermediate certificates. Leave the root out.

```text
# cd /etc/nginx/ssl
# cat eportal.crt intermediate.crt > eportal-fullchain.crt
# openssl verify -CAfile root-ca.crt -untrusted intermediate.crt eportal.crt   # expect: OK
```

The intermediate is required. Without it, servers reject ePortal even when they trust your root.

## 3. Trust the Root CA on Every KernelCare Server

Every KernelCare server must trust your root CA before you switch nginx in step 4. Copy `root-ca.crt` to every KernelCare server, and to every ePortal node if you use [replication](/eportal/#high-availability), then add it to the system trust store. The KernelCare agent, `curl`, `yum`, `dnf` and `apt` all use that store.

On RHEL, AlmaLinux, Rocky Linux, CentOS, Oracle Linux, CloudLinux and Amazon Linux, run:

```text
# cp root-ca.crt /etc/pki/ca-trust/source/anchors/ && update-ca-trust
```

On Debian and Ubuntu, run the command below. The file must be PEM, and its name must end in `.crt`.

```text
# cp root-ca.crt /usr/local/share/ca-certificates/root-ca.crt && update-ca-certificates
```

Add the root CA to the image or provisioning of servers you create later, too.

ePortal nodes check each other's certificates when they replicate. On the CentOS 7 RPM and the Ubuntu 20.04 package, ePortal 4.0-1 doesn't support replication over HTTPS to a node with a private-CA certificate. On the other builds, a node checks against the system store, with two exceptions:

- **`CA_BUNDLE`:** if this setting names a CA file, ePortal uses that file instead. Add the root CA to it.
- **`USE_CERTIFI`:** if this setting is on, ePortal uses the CA bundle it ships instead. Turn it off, or set `CA_BUNDLE`.

Do not use `kcarectl --no-check-cert` or `CHECK_SSL_CERTS=False` in `kcare.conf`. Both turn certificate checking off entirely.

## 4. Switch ePortal's nginx to the New Certificate

The package installs the TLS settings as a template, `/etc/nginx/eportal.ssl.conf.example`. The ePortal server block in `/etc/nginx/conf.d/eportal.conf` serves port 80 only, until it includes `eportal.ssl.conf`. If HTTPS was never enabled on this ePortal, create the file and add the include:

```text
# cp /etc/nginx/eportal.ssl.conf.example /etc/nginx/eportal.ssl.conf
# grep -q 'include eportal.ssl.conf;' /etc/nginx/conf.d/eportal.conf \
    || sed -i '3i \ include eportal.ssl.conf;' /etc/nginx/conf.d/eportal.conf
# grep -n 'include eportal.ssl.conf' /etc/nginx/conf.d/eportal.conf   # must be inside server { }
```

In `/etc/nginx/eportal.ssl.conf`, replace the template's `server_name`, `ssl_certificate` and `ssl_certificate_key` values:

```nginx
server_name eportal.example.com;
ssl_certificate /etc/nginx/ssl/eportal-fullchain.crt;
ssl_certificate_key /etc/nginx/ssl/eportal.key;
```

Point `ssl_certificate` at the chain file from step 2, not at `eportal.crt`. The template's own values, `/etc/ssl/certs/your-cert.crt` and `/etc/ssl/private/your-cert.key`, name files that don't exist.

Port 443 must be open in the ePortal server's firewall. The RPM opens only port 80 in firewalld. For example, with firewalld:

```text
# firewall-cmd --permanent --add-port=443/tcp && firewall-cmd --reload
```

Then check the configuration and restart nginx. A restart applies the new certificate reliably, where a reload can leave nginx on the old one. If you used Let's Encrypt before, delete that certificate so its renewal stops:

```text
# nginx -t && systemctl restart nginx
# certbot delete --cert-name eportal.example.com   # only if Let's Encrypt was used
```

Package upgrades keep `eportal.conf` and `eportal.ssl.conf`. The nginx configuration ePortal renders at each start goes to a separate file, `/etc/nginx/conf.d/eportal-private.conf`, so it doesn't undo these changes.

## 5. Move Servers Registered over Plain HTTP to HTTPS

Servers registered while ePortal was HTTP-only keep `http://` URLs, and ePortal keeps answering on port 80, so they never use the new certificate. Check each server:

```text
# grep -E 'PATCH_SERVER|REGISTRATION_URL' /etc/sysconfig/kcare/kcare.conf
```

If it shows `http://`, switch the agent configuration to `https://` with ePortal's `set-patch-server` endpoint. Do step 3 on the server first, because `curl` checks the certificate.

```text
# curl -sS https://eportal.example.com/set-patch-server | bash
```

Then check where the server gets the KernelCare package:

```text
# grep -s http /etc/yum.repos.d/kernelcare.repo /etc/apt/sources.list.d/kcare.list
```

If the URLs point to your ePortal over `http://`, switch them too:

```text
# curl -sS https://eportal.example.com/set-kernelcare-repo | bash
```

Skip this command if the URLs point elsewhere, such as `repo.cloudlinux.com`. It moves the KernelCare repository to ePortal, whatever host the URLs named before.

The endpoints write the scheme and host the request used, as in [Changing ePortal IP/domain](/eportal/#changing-eportal-ipdomain).

## 6. Verify from Each KernelCare Server

**Existing servers:** `PATCH_SERVER` must show `https://` (step 5).

```text
# curl -sS -o /dev/null -w '%{http_code}\n' https://eportal.example.com/admin/login   # expect 200
# kcarectl --update
```

`kcarectl` retries a failed connection several times before it reports the error, and it can still exit with status 0. Wait for it to finish, then check that its output has no `CERTIFICATE_VERIFY_FAILED`.

**New servers** register as before, once they trust the root CA (step 3):

```text
# curl -s https://eportal.example.com/install-kernelcare | bash
# kcarectl --register <key>
# kcarectl --update
```

## ePortal in Docker

**Mount the certificate and one nginx server block into the container.** The image renders its own nginx configuration at each start, so it has no `eportal.ssl.conf` to edit. It still reads every file in `/etc/nginx/conf.d`, and a server block mounted there serves HTTPS next to the image's port 80 server. The steps above change as follows:

- **Steps 1 and 2:** run them on the Docker host.
- **Step 3:** do it on every KernelCare server as written. If you use replication, also give each ePortal container a CA bundle, as described in [Trust the Root CA in an ePortal Container](#trust-the-root-ca-in-an-eportal-container).
- **Step 4:** mount the files as shown below instead.
- **Steps 5 and 6:** no change.

Create `/etc/eportal-tls.conf` on the Docker host:

```nginx
server {
    listen 443 ssl;
    server_name eportal.example.com;
    ssl_certificate /etc/nginx/ssl/eportal-fullchain.crt;
    ssl_certificate_key /etc/nginx/ssl/eportal.key;
    client_max_body_size 64M;

    location / {
        proxy_pass http://127.0.0.1:80;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Then add these options to the container's `docker run` command, and recreate the container:

```text
-v /etc/eportal-tls.conf:/etc/nginx/conf.d/eportal-tls.conf:ro -v /etc/nginx/ssl:/etc/nginx/ssl:ro
```

- **The block passes requests to the image's own port 80 server.** It relies on nothing else inside the image, so an image upgrade keeps it working.
- **`X-Forwarded-Proto https` is required.** Without it, the step 5 endpoints write `http://` URLs, and servers stay on plain HTTP.
- **Ports:** with `--network=host`, nginx in the container listens on port 443 of the host. Without it, publish the port with `-p 443:443`. Open port 443 in the host firewall, as in step 4.
- **`--user`:** the user or group the container runs as must be able to read `eportal.key`. With `--user <uid>` alone, the container runs in group 0 (root), so a key owned by `root:root` with mode 640 works. With `--user <uid>:<gid>`, give that group read access, for example `chown root:<gid> eportal.key && chmod 640 eportal.key`. Otherwise the container exits at start, and `docker logs` shows `cannot load certificate key "/etc/nginx/ssl/eportal.key"` with `Permission denied`.
- **Renewal:** replace the files in `/etc/nginx/ssl` and run `docker restart` on the container. nginx loads the certificate only at start.

In the troubleshooting section below, the nginx paths and errors refer to `/etc/eportal-tls.conf`, not to `eportal.ssl.conf`. If nginx can't load a file the block names, the container exits at start. Read the error in `docker logs`.

You can also leave the container on plain HTTP and end TLS in a reverse proxy in front of it, on the host or on a load balancer, as in [Terminate TLS on external balancer](/eportal/#terminate-tls-on-external-balancer). The server block above works there too: set `proxy_pass` to the container's address. On the Docker host with `--network=host`, the container already uses port 80, so remove the proxy's default port 80 server. Otherwise the proxy fails to start with `bind() to 0.0.0.0:80 failed (98: Address in use)`.

### Trust the Root CA in an ePortal Container

ePortal nodes check each other's certificates when they replicate. In the container, ePortal checks them against the image's CA bundle, not the host's trust store. Build a bundle that holds the image's public roots and your root CA, then pass it to the container with `EPORTAL_CA_BUNDLE`. The bundle replaces the image's own for every request ePortal makes, including those to the patch source, so it has to keep the public roots:

```text
# docker run --rm --entrypoint cat kernelcare/eportal:latest /etc/pki/tls/certs/ca-bundle.crt > /etc/eportal-ca-bundle.crt
# cat root-ca.crt >> /etc/eportal-ca-bundle.crt
```

Add these options to the container's `docker run` command:

```text
-v /etc/eportal-ca-bundle.crt:/etc/eportal/ca-bundle.crt:ro -e EPORTAL_CA_BUNDLE=/etc/eportal/ca-bundle.crt
```

Without the bundle, replication over HTTPS stops: `kc.eportal replication --short-status` reports `"ok": false`, and `docker logs` shows `Unable to fetch remote changes from https://...`. Rebuild the bundle when you upgrade the image, so it keeps the image's current public roots.

## Troubleshooting

Two mistakes are common: nginx can't find the certificate files, or a server doesn't trust the root CA.

### Missing Certificate or Key File

**The paths in `eportal.ssl.conf` must name the files you created, exactly.** If a path names a missing file, `nginx -t` fails, and nginx won't load the configuration. The error names the path it tried, for example:

```text
nginx: [emerg] cannot load certificate "/etc/ssl/certs/your-cert.crt": BIO_new_file() failed (SSL: ...)
```

That path is the template's placeholder: step 4 was not finished. To compare what nginx reads with the files you have, run:

```text
# grep -E '^\s*ssl_certificate(_key)?\s' /etc/nginx/eportal.ssl.conf
# ls -l /etc/nginx/ssl/
```

Each path in the first output must appear in the second. Check the file names letter by letter: `eportal-fullchain.crt`, not `eportal-fullchain.pem` or `fullchain.crt`. Fix the file name or the path, then run `nginx -t` again.

### A Server Doesn't Trust the Root CA

**Every KernelCare server checks ePortal's certificate against its own trust store.** A server that missed step 3 can't reach ePortal over HTTPS, while the other servers work. Its `curl` prints:

```text
curl: (60) SSL certificate problem: unable to get local issuer certificate
```

and `kcarectl` reports `CERTIFICATE_VERIFY_FAILED`. On CentOS 7, the `curl` message differs. Repeat step 3 on that server, then step 6. On Debian and Ubuntu, `update-ca-certificates` reads only files whose name ends in `.crt`: a copy named `root-ca.pem` is skipped without an error.

### Error Messages

| Error | Fix |
| --- | --- |
| `unable to get local issuer certificate` on all servers | The chain file lacks the intermediate, or `ssl_certificate` names `eportal.crt` (steps 2 and 4) |
| `unable to get local issuer certificate` on some servers | The root CA isn't trusted on those servers (step 3) |
| Hostname mismatch | Reissue the certificate with the correct Subject Alternative Name |
| nginx: `BIO_new_file() failed` | The path in `eportal.ssl.conf` names no file (see above) |
| nginx: `PEM_read_bio_X509_AUX() failed` | The certificate isn't in PEM format. Ask your certificate team for PEM |
| nginx: `key values mismatch` | The chain file doesn't start with the server certificate (step 2), or the certificate was not issued from this server's CSR |
| `Connection refused` or `Couldn't connect to server` on port 443 | Nothing listens on port 443: the `include eportal.ssl.conf;` line is missing or outside `server { }`, or `nginx -t` failed and nginx kept the old configuration (step 4) |
| `No route to host` or a timeout on port 443 | The firewall blocks port 443 (step 4) |
| A server still connects over `http://` | Move it to HTTPS (step 5) |

The first two rows print the same error. CentOS 7 servers print a different message for both. To tell the two cases apart, check how many certificates ePortal sends. Two or more lines (`0 s:`, `1 s:`) mean the chain includes the intermediate:

```text
# openssl s_client -connect eportal.example.com:443 -servername eportal.example.com </dev/null 2>/dev/null \
    | grep -E '^ *[0-9] s:'
```
