<!-- markdownlint-disable MD029 MD024 MD036 -->

# SecureChain for Open Source Software

:::tip Set up SecureChain
Install the `tuxcarectl` CLI, sign in and scan your first project with the **[TuxCare Pulse quickstart](https://sc.tuxcare.cloud/guide/start)**. For what the portal and the CLI do, see [TuxCare Pulse and the tuxcarectl CLI](/securechain/cli/).
:::

<SecureChainEcosystemSelector />

## What SecureChain Covers

* Verified, signed builds from trusted sources
* Coverage that continues after upstream end of life
* A single registry your developers and CI already know how to talk to

**[Connect the registry](https://sc.tuxcare.cloud/guide/registry)** — point the CLI and your CI jobs at the TuxCare registry. If your company installs packages only through its own repository manager, mirror the registry in JFrog Artifactory or Sonatype Nexus Repository instead.

## Vulnerability Coverage and Target Response Times

TuxCare employs the Common Vulnerability Scoring System (CVSS) to assess the severity of security vulnerabilities. TuxCare's severity rating system for patching vulnerabilities integrates both NVD scoring and vendor scoring (when available). When the vendor's score is lower than the NVD score, the NVD score takes priority.

Aligning with many industry standards and regulatory requirements, TuxCare delivers timely security updates. For instance, the Payment Card Industry Data Security Standard (PCI DSS) requires organizations to address all 'High' vulnerabilities (CVSS score of 7.0+) within 30 days. Other regulations and standards, such as the Health Insurance Portability and Accountability Act (HIPAA) for healthcare or the Federal Information Security Management Act (FISMA) for government agencies, uphold similar requirements.

* **Vulnerability coverage.** TuxCare provides security patches for critical (CVSS 9.0+), high (CVSS 7.0–8.9), medium (CVSS 4.0–6.9), and low (CVSS below 4.0) vulnerabilities. TuxCare reserves the right to offer a mitigation strategy as an alternative to a direct code fix.

* **Response time.** Target response times depend on the support stage a package version sits in. TuxCare will make commercially reasonable efforts to adhere to the following guidelines.

Each minor version of a package sits in one of three support stages. A version changes stage on an event, not after a set time:

* **Maintenance** — the default stage. Upstream still releases fixes, and TuxCare rebuilds them from source. Response times start from the upstream fix.
* **Sustained** — upstream has stopped fixing, and TuxCare patches the version itself. A version enters this stage when upstream misses a CVE fix window, leaves a CVE from its own release notes unfixed, or goes 9 months without activity on that version. Response times start from CVE publication, once the CVE describes the issue in enough detail to reproduce it.
* **Endless Lifecycle Support (ELS)** — TuxCare keeps patching a version that upstream has left behind. A version enters this stage after 3 full months in Sustained with no upstream activity, or on an upstream end-of-life date announced more than 3 months in advance.

| Severity | Maintenance *(from upstream fix)* | Sustained *(from CVE publication)* |
| :-- | :-: | :-: |
| Critical (CVSS 9.0+) | 7 days | 14 days |
| High (CVSS 7.0–8.9) | 14 days | 14 days |
| Medium (CVSS 4.0–6.9) | 30 days | 60 days |
| Low (CVSS below 4.0) | 60 days | 90 days |

## Incident Reporting and Response Timeframe

Customers can report vulnerabilities by submitting a ticket through the [TuxCare Support Portal](https://tuxcare.com/support-portal/). TuxCare commits to providing an initial response to any reported issue within 3 days.

TuxCare reviews requests for customer-directed security patches for CVEs that are outside of the SecureChain scope within 3 working days. If TuxCare accepts the request, it provides the patch within the next 60 days.

Handling Multiple Vulnerabilities: When customers report several CVEs for fixing at the same time, TuxCare will discuss and agree upon resolution timelines separately with the customer.

## Enhanced Transparency & Visibility

TuxCare's commitment to transparency and visibility is foundational to the SecureChain offering. TuxCare provides verifiable metadata that helps customers understand package composition, software provenance, and vulnerability impact across the software supply chain.

* **SLSA Compliance**: TuxCare packages are built and signed to support verifiable Supply-chain Levels for Software Artifacts (SLSA) compliance at Level 3. Builds run from vetted sources, include attestations for dependencies, and undergo continuous testing to maintain integrity and trust.
* **Software Bill of Materials (SBOM)**: Machine-readable SBOMs provide visibility into package composition and dependencies, supporting software supply chain transparency and accountability. Depending on the package, TuxCare provides SBOMs in industry-standard formats — SPDX and CycloneDX.
* **Vulnerability Exploitability eXchange (VEX)**: Machine-readable VEX documents provide contextual vulnerability information, helping teams understand which known CVEs affect specific package versions and reduce remediation noise. TuxCare publishes VEX in standard formats, including CycloneDX VEX.
* **Verifiable Integrity and Provenance**: Packages and metadata provide end-to-end provenance information, helping customers verify the build, test, and distribution history of the software.
* **Secure Distribution**: TuxCare-managed infrastructure distributes signed packages and associated metadata, ensuring authenticity and integrity.

### Repacked Packages

For certain packages whose published version cannot be traced to a public source-code commit, or that contain closed-source components, SecureChain may repack vendor-published archives without rebuilding from source. TuxCare limits repacking to vendors on its approved vendor list.

Each repacked package is:

* Scanned for malware
* Checksum-verified
* Cryptographically signed
* Packaged on TuxCare-controlled infrastructure
* Subject to a pre-publication hold
* Clearly labeled as repacked

TuxCare-generated provenance covers its repackaging process, not the vendor's original build.

## Support Duration

TuxCare provides continuous security patching for all SecureChain-supported open-source packages for as long as your organization requires them, eliminating the need for rushed or disruptive upgrades.

TuxCare delivers all updates at a fixed price for the full term of your contract, ensuring predictable costs and uninterrupted protection.

## Technical Support

TuxCare provides technical support according to the standard [support policy](https://tuxcare.com/TuxCare-support-policy.pdf).

It delivers 24/7/365 access to TuxCare's support team through the [TuxCare Support Portal](https://tuxcare.com/support-portal/) and to TuxCare's online knowledge base.

## What's Next?

<WhatsNext hide-title>

* ![](/images/box.webp) [Switch from Another Provider](/securechain/switch-from-another-provider/) — Move a JavaScript project to SecureChain from another security patch provider
* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/) — Track vulnerability fixes and updates

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/box.webp) [TuxCare Pulse and the tuxcarectl CLI](/securechain/cli/) — The portal and CLI for SecureChain
* ![](/images/book-alt.webp) [ELS for Operating Systems](/els-for-os/) — Every distribution and version covered by ELS
* ![](/images/book-alt.webp) [ELS for Runtimes](/els-for-runtimes/) — Every runtime and version covered by ELS

</RelatedPages>

