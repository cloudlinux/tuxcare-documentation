# MySQL

Endless Lifecycle Support (ELS) for MySQL from TuxCare provides security fixes for versions that have reached end-of-life. With ELS, you can continue running your deployments without vulnerability concerns, even after official support has ended.

This product ships MySQL Community Server only. Percona Server is patched separately — see [Percona Server](/els-for-applications/percona-server/).

## Supported Versions

| OS                                                      | Package Type | OS Version | MySQL version |
| :-----------------------------------------------------: | :----------: | :--------: | :-----------: |
| EL 7 (CentOS, CloudLinux, Oracle Linux, etc.)          | RPM          | 7.x        | 8.0           |
| EL 8 (AlmaLinux, CloudLinux, RHEL, etc.)               | RPM          | 8.x        | 8.0           |
| EL 9                                                    | RPM          | 9.x        | 8.0           |
| Ubuntu                                                  | DEB          | 22.04      | 8.0           |
| Ubuntu                                                  | DEB          | 24.04      | 8.0           |

**Supported architectures:** x86_64 (64-bit) for RPM, amd64 for DEB

<ContactSales text="Other versions and architectures available upon request. Contact sales@tuxcare.com for more information." />

## Installation

<ELSPrerequisites>

* A valid TuxCare ELS license key - contact [sales@tuxcare.com](mailto:sales@tuxcare.com) to obtain one
* Root or `sudo` access to the server

</ELSPrerequisites>

<ELSSteps>

1. Download the installer script

   <CodeTabs :tabs="[
     { title: 'RPM', content: `wget https://repo.tuxcare.com/mysql-els/install-mysql-els-repo.sh` },
     { title: 'DEB', content: `wget https://repo.tuxcare.com/mysql-els/install-mysql-els-deb-repo.sh` }
   ]" />

2. Run the installer script with your license key

   <CodeTabs :tabs="[
     { title: 'RPM', content: `sh install-mysql-els-repo.sh --license-key XXXXXXXX` },
     { title: 'DEB', content: `bash install-mysql-els-deb-repo.sh --license-key XXXXXXXX` }
   ]" />

3. Verify the repository is enabled

   <CodeTabs :tabs="[
     { title: 'RPM', content: `yum info els-mysql-release` },
     { title: 'DEB', content: `apt-cache show els-mysql-release` }
   ]" />

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=EL+7&product=EL+8&product=EL+9&product=Ubuntu+22.04&product=Ubuntu+24.04&component=mysql) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=EL+7&product=EL+8&product=EL+9&product=Ubuntu+22.04&product=Ubuntu+24.04&q=mysql) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/) — Full list of product parts covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-applications/managing-els-repository/) — Upgrade to a newer version, and get source code
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-applications/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Applications](/els-for-applications/) — Every application and version covered by ELS

</RelatedPages>
