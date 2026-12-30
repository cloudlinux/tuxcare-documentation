# Oracle Linux 7 ELS

<ELSVendorEol os="oracle-linux-7-els" />

## Installation

<ELSPrerequisites>

* A valid TuxCare Endless Lifecycle Support (ELS) license key
* Root access to the server
* TCP port 443 open to `cln.cloudlinux.com` and `repo.tuxcare.com`
* Architecture: x86_64. For other architectures, please contact [sales@tuxcare.com](mailto:sales@tuxcare.com).

</ELSPrerequisites>

<ELSSteps>

1. Download the install script

   ```
   wget https://repo.tuxcare.com/oraclelinux7-els/install-oraclelinux7-els-repo.sh
   ```

2. Run with your license key (see [Prerequisites](#prerequisites) above)

   The script registers the server in the CLN with the key, adds a PGP key to the server.

   ```
   sh install-oraclelinux7-els-repo.sh --license-key XXXXXXXX
   ```

3. Verify that the installation was successful by running the following command

   ```
   yum info els-define
   ```

   It should return information about the available package. If the package information is displayed, the installation was successful.
   After that, you can install updates from the repository using a standard `yum upgrade` command.

   Example:

   ```
   [els@oraclelinux7 ~]# yum info els-define
   Loaded plugins: fastestmirror
   Loading mirror speeds from cached hostfile
   Installed Packages
   Name        : els-define
   Arch        : x86_64
   Version     : 1
   Release     : 1.0.4.el7
   Size        : 52
   Repo        : installed
   From repo   : oraclelinux7-els
   Summary     : OEL7 Server els-release file
   License     : GPLv2
   Description : OEL7 Server els-release file
   ```

</ELSSteps>

### UEKR6 Repository

To get the UEK R6 (5.4) kernel from TuxCare, enable the UEKR6 repository. The `els-os-release` package, version 1.0.0-2 and later, adds this repository in `/etc/yum.repos.d/oraclelinux7-els-uekr6.repo`. It is disabled by default.

:::warning Note:
After you enable this repository, `yum upgrade` on a server with UEK R5 (4.14) also installs the UEK R6 kernel.
:::

:::tip
If you previously added this repository manually, follow the same steps. The package does not overwrite your existing repository file.
:::

<ELSSteps>

1. Install or update the `els-os-release` package

   ```
   yum install els-os-release
   ```

2. Enable the repository

   `yum-config-manager` comes with the `yum-utils` package.

   ```
   yum-config-manager --enable oraclelinux7-els-UEKR6
   ```

3. Check that the UEK R6 kernel is available

   On first use, yum asks to import the TuxCare GPG key. Answer `y`.

   ```
   yum list kernel-uek
   ```

   The output should list `kernel-uek` from `oraclelinux7-els-UEKR6`.

4. Install the kernel, then reboot the server to start using it

   ```
   yum install kernel-uek
   ```

5. After the reboot, check that the server runs the new kernel

   ```
   uname -r
   ```

   The output should start with `5.4.17` and contain `el7uek`.

</ELSSteps>


## What's Next?

<WhatsNext hide-title>

* ![](/images/shield-alert.webp) [OVAL](https://security.tuxcare.com/oval/els_os/oraclelinux7els/oval.xml) — Open Vulnerability and Assessment Language (OVAL) security data
* ![](/images/unlock-alt.webp) [CSAF](https://security.tuxcare.com/csaf/v2/els_os/oraclelinux7els/) — Common Security Advisory Framework (CSAF) security advisories
* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Oracle+Linux+7+ELS) — Track vulnerability fixes and updates
* ![](/images/box.webp) [Supported packages list](https://tuxcare.com/cve-tracker/products/?product=Oracle+Linux+7+ELS) — Full list of packages covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-os/managing-els-repository/) — Update packages, or remove the repository
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-os/machine-readable-security-data/) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Operating Systems](/els-for-os/) — Every distribution and version covered by ELS

</RelatedPages>
