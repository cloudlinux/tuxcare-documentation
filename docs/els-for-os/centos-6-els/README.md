# CentOS 6 ELS

<ELSVendorEol os="centos-6-els" />

## Installation

<ELSPrerequisites>

* A valid TuxCare Endless Lifecycle Support (ELS) license key
* A server running CentOS 6. On Red Hat Enterprise Linux (RHEL) 6, convert it first — see [Migrating from Red Hat Enterprise Linux 6](#migrating-from-red-hat-enterprise-linux-6)
* Root access to the server
* TCP port 443 open to `cln.cloudlinux.com`, `repo.cloudlinux.com`, and `els-rollout.cloudlinux.com`
* Architecture: x86_64 and i386. For other architectures, please contact [sales@tuxcare.com](mailto:sales@tuxcare.com).

</ELSPrerequisites>

<ELSSteps>

1. Download the install script

   ```
   wget https://repo.els.tuxcare.com/centos6-els/install-centos6-els-repo.sh
   ```

2. Run with your license key (see [Prerequisites](#prerequisites) above)

   The script registers the server in the CLN with the key, adds a PGP key to the server.

   ```
   sh install-centos6-els-repo.sh --license-key XXXXXXXX
   ```

3. Verify that the installation was successful by running the following command

   ```
   yum info els-define
   ```

   It should return information about the available package. If the package information is displayed, the installation was successful.
   After that, you can install updates from the repository using a standard `yum upgrade` command.

   Example:

   ```
   [els@centos6 ~]# yum info els-define
   Loaded plugins: fastestmirror
   Loading mirror speeds from cached hostfile
   Available Packages
   Name        : els-define
   Arch        : x86_64
   Version     : 1
   Release     : 1.0.1.el6
   Size        : 2.6 k
   Repo        : centos6-els
   Summary     : CentOS Server simulate release file
   License     : GPLv2
   Description : CentOS Server simulate els release files
   ```

</ELSSteps>

## Migrating from Red Hat Enterprise Linux 6

TuxCare offers Endless Lifecycle Support (ELS) for CentOS 6, not for Red Hat Enterprise Linux (RHEL) 6. To put a RHEL 6 server under ELS, convert it to CentOS 6.10 first with the TuxCare migration script, then follow [Installation](#installation) above.

<ELSPrerequisites id="migration-prerequisites">

* Root access to the server
* RHEL 6.x — Server, Workstation, Client, or ComputeNode. The script stops if the server is not RHEL 6.x, or is already CentOS
* Architecture: x86_64, or 32-bit x86 (i386/i686). On a 32-bit system running a 64-bit kernel, run the script as `linux32 bash migration_to_centos.sh`
* `bash`, `coreutils`, `grep`, `gawk`, `sed`, `tar`, `gzip`, `curl`, `rpm`, and `yum` — all present on a minimal RHEL 6 install
* TCP port 443 open to `repo.els.tuxcare.com` on x86_64, or to `archive.kernel.org`, `vault.centos.org`, and `mirror.nsc.liu.se` on i386
* A backup or a snapshot of the server

</ELSPrerequisites>

:::warning Note:
There is no rollback. The script does not unregister the server from Red Hat — to release its subscription, run `subscription-manager unregister` before you migrate.
:::

<ELSSteps>

1. Download the migration script

   ```
   curl -fsSLO https://repo.els.tuxcare.com/centos6-els/migration_to_centos.sh
   ```

2. Run the script as root

   ```
   bash migration_to_centos.sh
   ```

   The script lists what it will change and asks for confirmation. Add `-f` to skip the prompt on an unattended run, or `-h` to print the options and the exit codes.

   It downloads `centos-release` 6.10 and verifies its checksum before it changes anything on the server. It then removes the RHEL subscription, RHN, and release packages, backs up the RHSM and RHN state to `/root/rhel-state-backup-<timestamp>.tar.gz`, disables `/etc/yum.repos.d/redhat.repo`, installs `centos-release` 6.10, and points the CentOS repositories at the mirror that served the verified package.

   The script writes every step to `/var/log/migration_to_centos.log`.

3. Update the system and reboot

   ```
   yum update
   reboot
   ```

4. Verify that the server is now CentOS 6.10

   ```
   cat /etc/centos-release
   ```

   Example:

   ```
   CentOS release 6.10 (Final)
   ```

</ELSSteps>

The server now runs CentOS 6.10. Go to [Installation](#installation) above to add the CentOS 6 ELS repository.

## What's Next?

<WhatsNext hide-title>

* ![](/images/shield-alert.webp) [OVAL](https://security.tuxcare.com/oval/els_os/centos6els/oval.xml) — Open Vulnerability and Assessment Language (OVAL) security data
* ![](/images/unlock-alt.webp) [CSAF](https://security.tuxcare.com/csaf/v2/els_os/centos6els/) — Common Security Advisory Framework (CSAF) security advisories
* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=CentOS+6+ELS) — Track vulnerability fixes and updates
* ![](/images/box.webp) [Supported packages list](https://tuxcare.com/cve-tracker/products/?product=CentOS+6+ELS) — Full list of packages covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-os/managing-els-repository/) — Update packages, or remove the repository
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-os/machine-readable-security-data/) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Operating Systems](/els-for-os/) — Every distribution and version covered by ELS

</RelatedPages>
