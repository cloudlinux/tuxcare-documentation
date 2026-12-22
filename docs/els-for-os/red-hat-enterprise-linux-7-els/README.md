# Red Hat Enterprise Linux 7 ELS

<ELSVendorEol os="red-hat-enterprise-linux-7-els" />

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
   wget https://repo.tuxcare.com/rhel7-els/install-rhel7-els-repo.sh
   ```

2. Run with your license key (see [Prerequisites](#prerequisites) above)

   The script registers the server in the CLN with the key, adds a PGP key to the server.

   ```
   sh install-rhel7-els-repo.sh --license-key XXXXXXXX
   ```

3. Verify that the installation was successful by running the following command

   ```
   yum info els-define
   ```

   It should return information about the available package. If the package information is displayed, the installation was successful.
   After that, you can install updates from the repository using a standard `yum upgrade` command.

</ELSSteps>

### Switching from the Red Hat ELS Add-On

To move a RHEL 7.9 server from the Red Hat Extended Life Cycle Support (ELS) Add-On to TuxCare ELS, disable the Red Hat ELS repository, then install TuxCare ELS as usual.

<ELSSteps>

1. Disable the Red Hat ELS repository

   ```
   subscription-manager repos --disable=rhel-7-server-els-rpms
   ```

   If the repository stays enabled, `yum` takes each package from whichever repository has the higher version, and some packages keep coming from Red Hat.

2. Download the install script

   ```
   wget https://repo.tuxcare.com/rhel7-els/install-rhel7-els-repo.sh
   ```

3. Run with your license key

   ```
   sh install-rhel7-els-repo.sh --license-key XXXXXXXX
   ```

4. Verify that the TuxCare repository is available

   ```
   yum info els-define
   ```

   The command returns information about the `els-define` package.

5. Install updates from the TuxCare repository

   ```
   yum upgrade
   ```

</ELSSteps>

::: warning
Red Hat ELS packages that are already installed and are newer than the TuxCare builds stay on the server until TuxCare releases a higher version.
:::

#### Rolling back

```
sh install-rhel7-els-repo.sh --delete
```

The command releases the server registration and removes the TuxCare repository. Packages that are already installed stay on the server.

## What's Next?

<WhatsNext hide-title>

* ![](/images/shield-alert.webp) [OVAL](https://security.tuxcare.com/oval/els_os/rhel7els/oval.xml) — Open Vulnerability and Assessment Language (OVAL) security data
* ![](/images/unlock-alt.webp) [CSAF](https://security.tuxcare.com/csaf/v2/els_os/rhel7els/) — Common Security Advisory Framework (CSAF) security advisories
* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Red+Hat+Enterprise+Linux+7+ELS) — Track vulnerability fixes and updates
* ![](/images/box.webp) [Supported packages list](https://tuxcare.com/cve-tracker/products/?product=Red+Hat+Enterprise+Linux+7+ELS) — Full list of packages covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-os/managing-els-repository/) — Update packages, or remove the repository
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-os/machine-readable-security-data/) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Operating Systems](/els-for-os/) — Every distribution and version covered by ELS

</RelatedPages>
