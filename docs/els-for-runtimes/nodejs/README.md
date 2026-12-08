# Node.js

Endless Lifecycle Support (ELS) for Node.js from TuxCare provides security fixes for Node.js versions that have reached their end-of-life. With ELS, you can continue running your server vulnerability-free.

## About ALT-Node.js

alt-nodejs is a component provided by TuxCare designed for managing Node.js versions on servers and enabling users to run multiple Node.js versions simultaneously.

Here are the key features and characteristics of alt-nodejs:

* **Multiple Node.js Versions** - alt-nodejs allows the installation and usage of various Node.js versions on a single server. This enables users to select the Node.js version that best suits their applications.

* **User Segmentation** - alt-nodejs allows administrators to provide different Node.js versions for different users or applications. Each user can choose the Node.js version that suits their project.

* **Enhanced Compatibility** - alt-nodejs ensures maximum compatibility with various Node.js applications and frameworks. This includes optimizations and changes to make it compatible with a wide range of Node.js applications.

* **Updates and Support** - TuxCare provides regular updates for alt-nodejs, including bug fixes, performance improvements, and updates for new Node.js versions. This helps ensure the security and currency of Node.js usage.

* **Easy Version Switching** - alt-nodejs allows switching between versions; users can manage which Node.js version is active in their environment.

alt-nodejs provides a more flexible and convenient environment for working with different Node.js versions on a single server, which is particularly useful in development and production environments where multiple applications have varying requirements for Node.js versions.

## Supported OS and Node.js versions

<TableTabs>

  <template #Active_Support>

| Operating Systems                                                       | Package Type | OS Version | Node.js versions                           |
| :---------------------------------------------------------------------: | :----------: | :--------: | :----------------------------------------: |
| EL 6 (CentOS, CloudLinux, Oracle Linux, etc.)                           | RPM          | 6.x        | 12, 14                                     |
| EL 7 (CentOS, CloudLinux, Oracle Linux, etc.)                           | RPM          | 7.x        | 10, 12, 14, 16, 18, 19, 20                 |
| EL 8 (AlmaLinux, CentOS, CentOS Stream, CloudLinux, Oracle Linux, etc.) | RPM          | 8.x        | 10, 12, 14, 16, 17, 18, 19, 20, 22, 24, 26 |
| EL 9 (AlmaLinux, CentOS Stream, CloudLinux, Oracle Linux, etc.)         | RPM          | 9.x        | 10, 12, 14, 16, 18, 19, 20, 22, 24, 26     |
| EL 10 (AlmaLinux, CloudLinux, Oracle Linux, etc.)                       | RPM          | 10.x       | 10, 12, 14, 16, 18, 19, 20, 22, 24, 26     |
| Ubuntu                                                                  | DEB          | 18.04      | 12, 14, 16, 18, 20                         |
| Ubuntu                                                                  | DEB          | 20.04      | 12, 14, 16, 18, 20, 22                     |
| Ubuntu                                                                  | DEB          | 22.04      | 12, 14, 16, 18, 20, 22, 24                 |
| Ubuntu                                                                  | DEB          | 24.04      | 12, 14, 16, 18, 20, 22, 24, 26             |
| Ubuntu                                                                  | DEB          | 26.04      | 22, 24, 26                                 |
| Debian                                                                  | DEB          | 10         | 12, 14, 16, 18, 20                         |
| Debian                                                                  | DEB          | 11         | 12, 14, 16, 18, 20, 22                     |
| Debian                                                                  | DEB          | 12         | 12, 14, 16, 18, 20, 22, 23, 24             |
| Debian                                                                  | DEB          | 13         | 12, 14, 16, 18, 20, 22, 23, 24, 26         |
| Alpine Linux                                                            | APK          | 3.23       | 14, 16, 18, 20, 23                         |
| Alpine Linux                                                            | APK          | 3.24       | 14, 16, 18, 23                             |

**Supported architectures:**

* x86_64 — all supported OSes
* aarch64/arm64 — Debian 12 and 13, Alpine Linux 3.23 and later

<ContactSales text="Other versions and architectures available upon request. Contact sales@tuxcare.com for more information." />

  </template>

  <template #End_Of_Life>

TuxCare provides additional security support for Node.js versions after the end of support from the vendor.

*EOL — end of life, SST — security support time*

| Version |  Released  | EOL by vendor | SST by vendor (years) | EOL by TuxCare | SST by TuxCare after vendor's EOL (years) |
|:-------:|:----------:|:-------------:|:---------------------:|:--------------:|:----------------------------------------:|
|   12    | 23.04.2019 |  30.04.2022   |          3.0          |                |                                          |
|   14    | 21.04.2020 |  30.04.2023   |          3.0          |                |                                          |
|   16    | 20.04.2021 |  11.09.2023   |          2.3          |                |                                          |
|   18    | 19.04.2022 |  30.04.2025   |          3.0          |                |                                          |
|   20    | 18.04.2023 |  30.04.2026   |          3.0          |                |                                          |

  </template>

</TableTabs>

## Installation

<ELSPrerequisites>

* A valid TuxCare ELS license key — contact [sales@tuxcare.com](mailto:sales@tuxcare.com) to obtain one
* Root or `sudo` access to the server

</ELSPrerequisites>

<ELSSteps>

1. Download the installer script

   <CodeTabs :tabs="[
     { title: 'RPM', content: `wget https://repo.alt.tuxcare.com/alt-nodejs-els/install-els-alt-nodejs-rpm-repo.sh` },
     { title: 'DEB', content: `wget https://repo.alt.tuxcare.com/alt-nodejs-els/install-els-alt-nodejs-deb-repo.sh` },
     { title: 'APK', content: `wget https://repo.alt.tuxcare.com/alt-nodejs-els/install-els-alt-nodejs-apk-repo.sh` }
   ]" />

2. Run the installer script with your license key (see [Prerequisites](#prerequisites) above)

   The script registers the server with CLN, adds the PGP key and repository.

   <CodeTabs :tabs="[
     { title: 'RPM', content: `sh install-els-alt-nodejs-rpm-repo.sh --license-key XXX-XXXXXXXXXXXX` },
     { title: 'DEB', content: `bash install-els-alt-nodejs-deb-repo.sh --license-key XXX-XXXXXXXXXXXX` },
     { title: 'APK', content: `sh install-els-alt-nodejs-apk-repo.sh --license-key XXX-XXXXXXXXXXXX` }
   ]" />

3. Install a Node.js version

   You can install each version individually or all versions at once.

   <CodeTabs :tabs="[
     { title: 'RPM', content: `yum install alt-nodejs18*` },
     { title: 'DEB', content: `apt-get install alt-nodejs18*` },
     { title: 'APK', content: `apk add alt-nodejs18` }
   ]" />

   To install all versions at the same time (not available on Alpine Linux, which has no `alt-nodejs` meta-package):

   <CodeTabs :tabs="[
     { title: 'RPM', content: `yum groupinstall alt-nodejs` },
     { title: 'DEB', content: `apt-get install alt-nodejs` }
   ]" />

   To list available groups/meta-packages:

   <CodeTabs :tabs="[
     { title: 'RPM', content: `sudo yum group list` },
     { title: 'DEB', content: `apt list -a | grep alt-nodejs` },
     { title: 'APK', content: `apk search alt-nodejs` }
   ]" />

4. Verify the installation

   Check that the installed version runs. On RPM and DEB systems, activate it first; on Alpine Linux the binaries are in `/opt/alt/nodejs<version>/bin` and there is no `enable` script:

   <CodeTabs :tabs="[
     { title: 'RPM', content: `source /opt/alt/alt-nodejs18/enable && node -v` },
     { title: 'DEB', content: `source /opt/alt/alt-nodejs18/enable && node -v` },
     { title: 'APK', content: `/opt/alt/nodejs18/bin/node -v` }
   ]" />

5. Update packages

   <CodeTabs :tabs="[
     { title: 'RPM', content: `yum update 'alt-nodejs*'` },
     { title: 'DEB', content: `apt-get update && apt-get --only-upgrade install 'alt-nodejs*'` },
     { title: 'APK', content: `apk update && apk upgrade 'alt-nodejs*'` }
   ]" />

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Node.js) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=Node.js) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/products?product=Node.js) — Full list of product parts covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Local Mirror for ELS Node.js](/local-mirror-for-els-nodejs/) — Serve ELS updates from inside your network
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-runtimes/machine-readable-security-data/#nodejs) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Runtimes](/els-for-runtimes/) — Every runtime and version covered by ELS

</RelatedPages>
