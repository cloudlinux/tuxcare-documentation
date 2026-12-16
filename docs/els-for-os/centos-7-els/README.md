# CentOS 7 ELS

<ELSVendorEol os="centos-7-els" />

## Installation

<ELSPrerequisites>

* A valid TuxCare Endless Lifecycle Support (ELS) license key
* Root access to the server
* TCP port 443 open to `cln.cloudlinux.com`, `repo.tuxcare.com`, and `rollout.tuxcare.com`
* Architecture: x86_64, aarch64, and i686. For other architectures, please contact [sales@tuxcare.com](mailto:sales@tuxcare.com).

</ELSPrerequisites>

:::tip
On aarch64 and i686, ELS covers userspace packages. Kernel live patching is available for x86_64 only.
:::

<ELSSteps>

1. Download the install script

   ```
   wget https://repo.tuxcare.com/centos7-els/install-centos7-els-repo.sh
   ```

2. Run with your license key (see [Prerequisites](#prerequisites) above)

   The script registers the server in the CLN with the key, adds a PGP key to the server.

   ```
   sh install-centos7-els-repo.sh --license-key XXXXXXXX
   ```

3. Verify that the installation was successful by running the following command

   ```
   yum info els-os-release
   ```

   It should return information about the available package. If the package information is displayed, the installation was successful.
   After that, you can install updates from the repository using a standard `yum upgrade` command.

   Example:

   ```
   [els@centos7 ~]# yum info els-os-release
   Loaded plugins: fastestmirror
   Installed Packages
   Name        : els-os-release
   Arch        : noarch
   Version     : 1.0.0
   Release     : 2.el7
   Size        : 8.2 k
   Repo        : installed
   Summary     : TuxCare OS ELS repository configuration
   License     : GPLv2+
   Description : This package configures the TuxCare ELS repository for
               : CentOS/RHEL systems.
   ```

</ELSSteps>

## Backports Repository

The `centos7-els-backports` repository provides newer versions of some packages, such as ClamAV 1.4.x, curl 7.61 and git 2.27. ClamAV 1.4.x is available only from this repository.

:::warning
TuxCare provides backports packages as is: TuxCare does not apply security patches to them. They are not part of the supported ELS update stream.
:::

To set up and use the repository:

* Update `els-os-release`. Version 1.0.0-4 and later define the repository, disabled by default, in `/etc/yum.repos.d/centos7-els-backports.repo`.

  ```
  yum update els-os-release
  ```

* To install or update ClamAV from backports for a single command, enable the repository:

  ```
  yum --enablerepo=centos7-els-backports install clamav clamd
  yum --enablerepo=centos7-els-backports update 'clamav*' clamd
  ```

* To keep the repository enabled, limit it to the packages you need. Otherwise `yum upgrade` also replaces the system curl and git with their backports versions. `yum-config-manager` comes with the `yum-utils` package.

  ```
  yum-config-manager --enable centos7-els-backports
  yum-config-manager --save --setopt=centos7-els-backports.includepkgs='clamav* clamd'
  ```

## What's Next?

<WhatsNext hide-title>

* ![](/images/shield-alert.webp) [OVAL](https://security.tuxcare.com/oval/els_os/centos7els/oval.xml) — Open Vulnerability and Assessment Language (OVAL) security data
* ![](/images/unlock-alt.webp) [CSAF](https://security.tuxcare.com/csaf/v2/els_os/centos7els/) — Common Security Advisory Framework (CSAF) security advisories
* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=CentOS+7+ELS) — Track vulnerability fixes and updates
* ![](/images/box.webp) [Supported packages list](https://tuxcare.com/cve-tracker/products/?product=CentOS+7+ELS) — Full list of packages covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-os/managing-els-repository/) — Update packages, or remove the repository
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-os/machine-readable-security-data/) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Operating Systems](/els-for-os/) — Every distribution and version covered by ELS

</RelatedPages>
