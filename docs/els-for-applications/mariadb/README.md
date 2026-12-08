# MariaDB

Endless Lifecycle Support (ELS) for MariaDB from TuxCare provides security fixes for versions that have reached end-of-life. With ELS, you can continue running your deployments without vulnerability concerns, even after official support has ended.

## Supported Versions

| OS                                                   | Package Type | OS Version | MariaDB version |
| :--------------------------------------------------: | :----------: | :--------: | :-------------: |
| EL 7 (CentOS, CloudLinux, Oracle Linux, etc.)        | RPM          | 7.x        | 10.6            |
| EL 8 (CentOS, CloudLinux, Oracle Linux, etc.)        | RPM          | 8.x        | 10.6            |
| EL 9 (CentOS Stream, CloudLinux, Oracle Linux, etc.) | RPM          | 9.x        | 10.6            |

**Supported architecture:** x86_64 (64-bit)

<ContactSales text="Other versions and architectures available upon request. Contact sales@tuxcare.com for more information." />

## Installation

<ELSPrerequisites>

* A valid TuxCare ELS license key - contact [sales@tuxcare.com](mailto:sales@tuxcare.com) to obtain one
* Root or `sudo` access to the server

</ELSPrerequisites>

<ELSSteps>

1. Download the installer script

   ```text
   wget https://repo.tuxcare.com/mariadb-els/install-mariadb-els-repo.sh
   ```

2. Run the installer script with your license key

   ```text
   sh install-mariadb-els-repo.sh --license-key XXXXXXXX
   ```

3. Verify the repository is enabled

   ```text
   yum info els-mariadb-release
   ```

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=MariaDB) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=EL+7&product=EL+8&product=EL+9&q=mariadb) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/products?product=MariaDB) — Full list of product parts covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-applications/managing-els-repository/) — Update to a newer version of a patched application
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-applications/machine-readable-security-data/) — Software Bill of Materials, exploitability status and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Applications](/els-for-applications/) — Every application and version covered by ELS

</RelatedPages>
