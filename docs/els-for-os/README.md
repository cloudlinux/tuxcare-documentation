# Endless Lifecycle Support for OS

TuxCare's [Endless Lifecycle Support (ELS) for OS](https://tuxcare.com/extended-lifecycle-support/) service provides security updates and selected bug fixes for older versions of a variety of Linux distributions. These distributions have either reached their end of standard support from vendors or have reached End of Life (EOL).

TuxCare's ELS service provides solutions for organizations that are not yet ready to migrate to newer versions and that are seeking long-term stability for their out-of-date operating systems. The service coverage includes updates for the Linux kernel and a list of essential packages that are integral to server operations.

<ELSOSSelector />

## Support Duration

TuxCare provides continuous security patching for all supported end-of-life (EOL) operating systems for as long as your organization requires them, eliminating the need for rushed or disruptive upgrades. For each supported operating system, TuxCare commits to a support term of 25 years from the original EOL date, giving you a defined horizon for migration planning. The table below lists the original EOL date and the resulting TuxCare EOL date for every distribution.

TuxCare delivers all updates at a fixed price for the full term of your contract, ensuring predictable costs and uninterrupted protection.

| **Distribution** | **Original EOL date** | **TuxCare EOL date** |
|---|---|---|
| Amazon Linux 2 | June 30, 2026 | June 30, 2051 |
| Alpine Linux 3.18 | May 9, 2025 | May 9, 2050 |
| CentOS 6 | November 30, 2020 | November 30, 2045 |
| CentOS 7 | June 30, 2024 | June 30, 2049 |
| CentOS 8 | December 31, 2021 | December 31, 2046 |
| CentOS Stream 8 | May 31, 2024 | May 31, 2049 |
| CloudLinux 7 | June 30, 2024 | June 30, 2049 |
| Debian 10 | June 30, 2024 | June 30, 2049 |
| Debian 11 | August 31, 2026 | August 31, 2051 |
| Oracle Linux 6 | March 31, 2021 | March 31, 2046 |
| Oracle Linux 7 | December 31, 2024 | December 31, 2049 |
| Red Hat Enterprise Linux 7 | June 30, 2024 | June 30, 2049 |
| Ubuntu 16.04 | April 30, 2021 | April 30, 2046 |
| Ubuntu 18.04 | May 31, 2023 | May 31, 2048 |
| Ubuntu 20.04 | May 31, 2025 | May 31, 2050 |

## Technical Support

TuxCare provides technical support according to the standard [support policy](https://tuxcare.com/TuxCare-support-policy.pdf).
	
It delivers 24/7/365 access to TuxCare’s support team through the [TuxCare Support Portal](https://tuxcare.com/support-portal/) and to TuxCare’s online knowledge base.

## Vulnerability Coverage

TuxCare employs the Common Vulnerability Scoring System (CVSS) to assess the severity of security vulnerabilities. TuxCare's severity rating system integrates both NVD scoring and vendor scoring (when available); when the vendor's score is lower than the NVD score, the NVD score takes priority.

TuxCare shall provide security patches for high- and critical-risk vulnerabilities (CVSS 7 and above). For medium-risk vulnerabilities (CVSS 4.0 to 6.9), TuxCare may provide security patches where mitigations are not available, and there is sufficient customer demand. TuxCare reserves the right to offer a mitigation strategy as an alternative to a direct code fix.

Custom coverage options are available, including a 10-pack of customer-directed patches for clients who need CVEs patched outside of the ELS scope. Specific details regarding these coverage options and their pricing can be obtained by contacting the TuxCare sales team.

## Target Response Times

Aligning with many industry standards and regulatory requirements, TuxCare is committed to delivering timely security updates. For instance, the Payment Card Industry Data Security Standard (PCI DSS) mandates that all 'High' vulnerabilities (CVSS score of 7.0+) must be addressed within 30 days. Other regulations and standards, such as the Health Insurance Portability and Accountability Act (HIPAA) for healthcare or the Federal Information Security Management Act (FISMA) for government agencies, uphold similar requirements.

TuxCare will make commercially reasonable efforts to deliver security patches for critical and high-risk vulnerabilities (CVSS 7 and above) within 14 days from the date the vulnerabilities become publicly disclosed.

TuxCare reviews requests for customer-directed security patches for CVEs that are outside of the ELS scope within 3 working days. If TuxCare accepts the request, it provides the patch within the next 14 days.

## Rollout Process

For several platforms, TuxCare delivers security updates through staged rollout repositories. This process may take up to 14 additional days after a patch is published to stable repositories.

During the rollout period, updates are applied in the usual way with standard package manager commands. 

**For example, standard update for kernel**:

```
yum update kernel*
```

If you need to apply the fix immediately without waiting for the rollout to complete, you can use the bypass repository. The necessary instructions are always provided on the release information page.

**For example (packages in the 3rd rollout slot)**:

```
yum update kernel* --enablerepo=centos7els-rollout-3-bypass
```

You can track the status of vulnerabilities and their corresponding fixes via [tuxcare.com/cve-tracker](https://tuxcare.com/cve-tracker/):
* [Vulnerabilities](https://tuxcare.com/cve-tracker/)
* [Fixes](https://tuxcare.com/cve-tracker/fixes/)

## CVE Status Definition

- Needs Triage: Vulnerability information received and pending initial review
- In Research: Investigating the details of the vulnerability
- In Progress: Developing a fix for the identified vulnerability
- In Testing: Testing the developed fix for the vulnerability
- In Rollout: Releasing the fix in rollout repositories
- Released: Fix has been fully released to all users
- Ignored: This CVE is ignored for specific reasons (low score or another), detailed in the statement field
- Not Vulnerable: The vulnerability does not affect the TuxCare version
- Already Fixed: The vulnerability has already been addressed by the vendor

## Supported Packages

TuxCare's Endless Lifecycle Support provides updates for a comprehensive list of packages integral to server operations (100+ packages), providing maximum security for your operating system. You can view the full list of supported packages for each operating system, as well as get detailed information on the patched Common Vulnerabilities and Exposures (CVEs), in the [TuxCare CVE Tracker](https://tuxcare.com/cve-tracker/products/). The list of supported packages may change as projects can be added or removed from the list. Support for additional packages can be provided on request.

## Live Patching for ELS Systems

TuxCare provides KernelCare live patching for **CentOS 7 ELS** systems. [KernelCare](https://docs.tuxcare.com/live-patching-services/) is a product that provides security patches for a range of popular Linux kernels that can be installed without rebooting the system. It can be further enhanced with LibCare providing live security patches for critical shared libraries – openssl and glibc. Updating both the kernel and these libraries requires a system reboot while updating other packages does not. Using ELS, KernelCare and LibCare together provides comprehensive protection for your entire system without reboots and downtime.

You can add KernelCare to your ELS systems and start live patching them. You can also add ELS to systems already using KernelCare's live patching. Both ways, there's no need for system reboots or disruptions.

Please note that if you are using KernelCare on the system that will soon reach its end-of-life date, you will be able to continue using it after this date without subscribing to ELS. In this scenario, you will [still receive](https://docs.tuxcare.com/live-patching-services/#kernel-patching-lifetime) live kernel patches, but won’t receive security updates for other operating system packages which are delivered by ELS. At the same time, if you choose to uninstall KernelCare from your CentOS 7 ELS systems and subscribe these systems to ELS, all previously applied KernelCare patches will be removed. Consequently, the systems will start getting updates only from the ELS repository.

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-os/managing-els-repository/) — Update packages, or remove the repository
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-os/machine-readable-security-data/) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [Tracking Security Updates](/els-for-os/tracking-security-updates/) — Email and RSS notifications for new fixes

</RelatedPages>
