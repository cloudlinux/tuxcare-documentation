# Oracle Linux 6 ELS

<ELSVendorEol os="oracle-linux-6-els" />

## Installation

<ELSPrerequisites>

* A valid TuxCare Endless Lifecycle Support (ELS) license key
* Root access to the server
* TCP port 443 open to `cln.cloudlinux.com` and `repo.cloudlinux.com`
* Architecture: x86_64 and i686. For other architectures, please contact [sales@tuxcare.com](mailto:sales@tuxcare.com).

</ELSPrerequisites>

<ELSSteps>

1. Download the install script

   ```
   wget https://repo.els.tuxcare.com/oraclelinux6-els/install-oraclelinux6-els-repo.sh
   ```

2. Run with your license key (see [Prerequisites](#prerequisites) above)

   The script registers the server in the CLN with the key, adds a PGP key to the server.

   ```
   sh install-oraclelinux6-els-repo.sh --license-key XXXXXXXX
   ```

3. Verify that the installation was successful by running the following command

   ```
   yum info els-define
   ```

   It should return information about the available package. If the package information is displayed, the installation was successful.
   After that, you can install updates from the repository using a standard `yum upgrade` command.

   Example:

   ```
   Installed Packages
   Name        : els-define
   Arch        : x86_64
   Version     : 1
   Release     : 1.0.1.el6
   Size        : 60
   From repo   : oraclelinux6-els
   Summary     : OEL6 Server simulate release file
   License     : GPLv2
   Description : OLE6 Server simulate els release files
   ```

</ELSSteps>

**UEKR4 repository**

To use the `kernel-uek` package (x86_64 only), enable the TuxCare UEKR4 repository. The `els-os-release` package, version 1.0.0-3 and later, adds this repository in `/etc/yum.repos.d/oraclelinux6-els-uekr4.repo`. It is disabled by default.

:::warning Note:
After you enable this repository, `yum upgrade` on a server with an earlier UEK release also installs the UEK R4 (4.1.12) kernel.
:::

<ELSSteps>

1. Install or update the `els-os-release` package, and `yum-utils` for the next step

   ```
   yum install els-os-release yum-utils
   ```

2. Enable the repository together with the Oracle `ol6_UEKR4` repository

   `kernel-uek` needs the `linux-firmware` package from `ol6_UEKR4`. If `ol6_UEKR4` is disabled, installing or upgrading `kernel-uek` can fail with a dependency error.

   ```
   yum-config-manager --enable ol6_UEKR4 oraclelinux6-els-UEKR4
   ```

3. Check that both packages are available

   If yum asks to import the CloudLinux GPG key, answer `y`.

   ```
   yum list kernel-uek linux-firmware
   ```

   The output should list `kernel-uek` from `oraclelinux6-els-UEKR4` and `linux-firmware` from `ol6_UEKR4`.

   * If `kernel-uek` comes from `ol6_UEKR4`, the `els-os-release` package is older than 1.0.0-3. Run `yum clean all` and repeat from step 1.
   * If `kernel-uek` appears only under `Installed Packages`, the latest version is already installed. Skip the next step.

4. Install the kernel, then reboot the server to start using it

   ```
   yum install kernel-uek
   ```

5. After the reboot, check that the server runs the new kernel

   ```
   uname -r
   ```

   The output should start with `4.1.12` and contain `el6uek`.
   
</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/shield-alert.webp) [OVAL](https://security.tuxcare.com/oval/els_os/oraclelinux6els/oval.xml) — Open Vulnerability and Assessment Language (OVAL) security data
* ![](/images/unlock-alt.webp) [CSAF](https://security.tuxcare.com/csaf/v2/els_os/oraclelinux6els/) — Common Security Advisory Framework (CSAF) security advisories
* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Oracle+Linux+6+ELS) — Track vulnerability fixes and updates
* ![](/images/box.webp) [Supported packages list](https://tuxcare.com/cve-tracker/products/?product=Oracle+Linux+6+ELS) — Full list of packages covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-os/managing-els-repository/) — Update packages, or remove the repository
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-os/machine-readable-security-data/) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Operating Systems](/els-for-os/) — Every distribution and version covered by ELS

</RelatedPages>
