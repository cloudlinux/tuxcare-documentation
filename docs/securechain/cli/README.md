<!-- markdownlint-disable MD029 MD024 MD036 MD033 -->

# TuxCare Pulse and the tuxcarectl CLI

:::tip Documentation
The complete documentation of the portal and the CLI — getting started, every page and command, CI setup, administration — is the **[TuxCare Pulse user guide](https://sc.tuxcare.cloud/guide)**. This page is a short overview.

Straight to setup: **[Get started](https://sc.tuxcare.cloud/guide/start)** and **[CI/CD](https://sc.tuxcare.cloud/guide/ci-github)**.
:::

SecureChain has two tools you work with. The **portal** is **TuxCare Pulse**, the web application where your organization has a private workspace. The **CLI** is the `tuxcarectl` command that runs on a developer machine and in CI. The CLI sends the dependencies of a project to the workspace, the portal shows what is vulnerable and what to fix first, and the CLI moves the project to the TuxCare builds.

## The Portal

Your workspace in the portal — for example `name.sc.tuxcare.cloud` — keeps the dependencies of every repository and image you send, compares them with the advisory data, and keeps the result current. Nobody outside the workspace sees its repositories, scans or findings.

* **What do we ship?** Every scan is kept, so the dependencies of every repository, branch and image are in one place.
* **What is vulnerable now?** The matching runs in the portal. When a new advisory comes out, the portal checks the stored scans of each monitored branch again, and of each image, host and release — you learn about a new vulnerability without a new build.
* **What first?** Each finding has a severity, a fix deadline and a known-exploited flag. The fix plan names one version to move to for each package, and a TuxCare build when that build closes every finding of the package.
* **Who does what?** Triage states, departments, roles, alerts by email, Slack and webhook, and the audit log make the work of a team visible.
* **What goes to an auditor?** A scan you mark as a release is checked against each new advisory, and the Compliance page holds the EU Cyber Resilience Act (CRA) clocks, the products and the reports.
* **How do programs get in?** Access tokens for the CLI and CI, the REST API for scripts and dashboards, and the MCP server for AI assistants.

Guide: **[Use the portal](https://sc.tuxcare.cloud/guide/repositories)**.

## The CLI

`tuxcarectl` is one binary for Linux, macOS and Windows (x86-64 and ARM64) that runs on a developer machine and in a CI job. It reads the lockfiles of a project and sends the package list to your workspace — never the source code, file contents or environment variables. In CI it can fail a build on a high finding, or fail a pull request only on the findings that it adds.

`tuxcarectl harden` moves a project to the TuxCare builds: the same versions you use now, with the security fixes added, and an override where the package is a transitive dependency. `tuxcarectl unharden` puts back each line that `init`, `harden` and `update` changed. Every writing command has `--dry-run`.

`securechain` is the old name of the CLI, and it still works. Every package installs both commands, with `securechain` as a hard link to `tuxcarectl`. The new names — `tuxcarectl`, the `TUXCARE_` environment variables and `.tuxcare.yaml` — need CLI 0.1.93 or later.

Guide: **[Install the CLI](https://sc.tuxcare.cloud/guide/install)**, **[CI/CD](https://sc.tuxcare.cloud/guide/ci-github)**, **[Connect the registry](https://sc.tuxcare.cloud/guide/registry)**, **[CLI commands](https://sc.tuxcare.cloud/guide/reference)**.

## What's Next?

<WhatsNext hide-title>

* ![](/images/box.webp) [Switch from Another Provider](/securechain/switch-from-another-provider/) — Move a JavaScript project to SecureChain from another security patch provider
* ![](/images/wrench.webp) [TuxCare Pulse troubleshooting](https://sc.tuxcare.cloud/guide/help) — Common CLI and portal errors, and what to do about each
* ![](/images/book.webp) [CLI reference](https://sc.tuxcare.cloud/guide/reference) — Commands and options of the tuxcarectl CLI
* ![](/images/bolt.webp) [Complete guide](https://sc.tuxcare.cloud/guide) — The portal, the CLI, CI setup and administration
* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/) — Track vulnerability fixes and updates
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/book-alt.webp) [SecureChain](/securechain/) — Signed, continuously patched open-source packages

</RelatedPages>
