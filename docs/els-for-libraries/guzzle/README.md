# Guzzle

Endless Lifecycle Support (ELS) for Guzzle from TuxCare provides security fixes for Guzzle HTTP client library versions that have reached their end-of-life. With ELS, you can continue running your applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* **Guzzle** 6.0.2, 6.3.3, 6.5.8, 7.9.3, 7.10.0
* **Guzzle PSR-7** 1.1.0, 1.4.2, 1.9.1

Other versions upon request.

## Installation

<ELSPrerequisites>

* Nexus repository access credentials (username and password) — contact [sales@tuxcare.com](mailto:sales@tuxcare.com)
* To browse available artifacts, visit TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_php) and click Sign in in the top right corner. You may need to refresh the page after logging in.

</ELSPrerequisites>

<ELSSteps>

1. Locate the `auth.json` file

   Composer reads credentials from a per-user `auth.json`. Create or edit the file at:

   * **Linux/macOS**:
     
     ```
     ~/.composer/auth.json
     ```

   * **Windows**:
   
     ```
     %APPDATA%\Composer\auth.json
     ```

2. Add your TuxCare credentials

   Use either the Composer CLI or edit `auth.json` directly to add credentials for `nexus.repo.tuxcare.com`:

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer config --global --auth http-basic.nexus.repo.tuxcare.com USERNAME PASSWORD` },
     { title: 'auth.json', content: authjson }
   ]" />

   Replace `USERNAME` and `PASSWORD` with your TuxCare credentials (see [Prerequisites](#prerequisites) above).

3. Register the TuxCare repository

   Add the `els_php` Composer repository either via CLI or by editing `composer.json`:

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: cli },
     { title: 'composer.json', content: composerjson }
   ]" />

4. Install Guzzle

   Install the TuxCare-maintained Guzzle release that matches your project:

   <TableTabs label="Choose version: ">

   <template #Guzzle_6.3>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require guzzlehttp/guzzle:6.3.3-p2+tuxcare` },
     { title: 'composer.json', content: guzzlejson }
   ]" />

   </template>

   <template #Guzzle_6.0>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require guzzlehttp/guzzle:6.0.2-p1+tuxcare` },
     { title: 'composer.json', content: guzzlejson602 }
   ]" />

   </template>

   <template #Guzzle_6.5>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require guzzlehttp/guzzle:6.5.8-p1+tuxcare` },
     { title: 'composer.json', content: guzzlejson658 }
   ]" />

   </template>

   <template #Guzzle_7.10>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require guzzlehttp/guzzle:7.10.0-p1+tuxcare` },
     { title: 'composer.json', content: guzzlejson710 }
   ]" />

   </template>

   <template #Guzzle_PSR-7_1.1>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require guzzlehttp/psr7:1.1.0-p1+tuxcare` },
     { title: 'composer.json', content: psr7json110 }
   ]" />

   </template>

   <template #Guzzle_PSR-7_1.4>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require guzzlehttp/psr7:1.4.2-p1+tuxcare` },
     { title: 'composer.json', content: psr7json142 }
   ]" />

   </template>

   <template #Guzzle_PSR-7_1.9>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require guzzlehttp/psr7:1.9.1-p1+tuxcare` },
     { title: 'composer.json', content: psr7json }
   ]" />

   </template>

   </TableTabs>

   **Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.**

   :::tip

   If you edited `composer.json` manually, run `composer update` to install the package:
   
   ```
   composer update
   ```
   
   Composer will resolve dependencies against the TuxCare repository and install the patched releases.

   :::

</ELSSteps>

### Composer Repository Configuration

If you encounter dependency resolution errors like:

`packages from higher priority repository do not match your constraint`

it usually means your project requires a package version that is not yet available in the TuxCare repository.

**Solution**: Update your `composer.json` to set the TuxCare repository as non-canonical:

```
{
    "repositories": [
        {
            "type": "composer",
            "url": "https://nexus.repo.tuxcare.com/repository/els_php/",
            "canonical": false
        }
    ]
}
```

This allows Composer to fall back to Packagist for packages not available in the TuxCare repository, while still preferring TuxCare patches when available.

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?q=guzzlehttp%2Fguzzle) — Track vulnerability fixes and updates
* ![](/images/bolt.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?q=guzzlehttp%2Fguzzle) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?q=guzzlehttp%2Fguzzle) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_php/guzzlehttp/guzzle/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#PHP) — Upgrade a Composer package to a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — Software Bill of Materials, exploitability status and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

<script setup>

const authjson =
`{
  "http-basic": {
    "nexus.repo.tuxcare.com": {
      "username": "USERNAME",
      "password": "PASSWORD"
    }
  }
}`

const composerjson =
`{
    "repositories": [
        {
        "type": "composer",
        "url": "https://nexus.repo.tuxcare.com/repository/els_php/",
        "options": {
            "http": {
            "verify": true
            }
        }
        }
    ]
}`

const cli =
`composer config repositories.tuxcare '{"type":"composer","url":"https://nexus.repo.tuxcare.com/repository/els_php/","options":{"http":{"verify":true}}}' --json`

const guzzlejson =
`{
    "require": {
        "guzzlehttp/guzzle": "6.3.3-p2+tuxcare"
    }
}`

const guzzlejson602 =
`{
    "require": {
        "guzzlehttp/guzzle": "6.0.2-p1+tuxcare"
    }
}`

const guzzlejson658 =
`{
    "require": {
        "guzzlehttp/guzzle": "6.5.8-p1+tuxcare"
    }
}`

const guzzlejson710 =
`{
    "require": {
        "guzzlehttp/guzzle": "7.10.0-p1+tuxcare"
    }
}`

const psr7json110 =
`{
    "require": {
        "guzzlehttp/psr7": "1.1.0-p1+tuxcare"
    }
}`

const psr7json142 =
`{
    "require": {
        "guzzlehttp/psr7": "1.4.2-p1+tuxcare"
    }
}`

const psr7json =
`{
    "require": {
        "guzzlehttp/psr7": "1.9.1-p1+tuxcare"
    }
}`

</script>
