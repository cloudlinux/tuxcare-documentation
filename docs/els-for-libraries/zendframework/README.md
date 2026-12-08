# Zend Framework

Endless Lifecycle Support (ELS) for Zend Framework from TuxCare provides security fixes for end-of-life Zend Framework packages. With ELS, you can continue running your applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* **Zend Framework 1** 1.10.6, 1.11.0, 1.12.10
* **Zend Framework** 2.4.13, 2.5.3
* **Zend Form** 2.1.6
* **Zend View** 2.1.6
* **Zend HTTP** 2.5.6
* **Zend Session** 2.1.6
* **Zend Test** 2.6.1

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

4. Install the package

   Select your package, then install the TuxCare-maintained release that matches your project:

   <TableTabs label="Choose package: ">

   <template #zendframework>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require zendframework/zendframework:2.4.13-p1+tuxcare` },
     { title: 'composer.json', content: zf2json }
   ]" />

   </template>

   <template #zendframework1>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require zendframework/zendframework1:1.12.10-p1+tuxcare` },
     { title: 'composer.json', content: zf1json }
   ]" />

   </template>

   <template #zend-form>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require zendframework/zend-form:2.1.6-p1+tuxcare` },
     { title: 'composer.json', content: zendformjson }
   ]" />

   </template>

   <template #zend-http>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require zendframework/zend-http:2.5.6-p2+tuxcare` },
     { title: 'composer.json', content: zendhttpjson }
   ]" />

   </template>

   <template #zend-view>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require zendframework/zend-view:2.1.6-p1+tuxcare` },
     { title: 'composer.json', content: zendviewjson }
   ]" />

   </template>

   <template #zend-session>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require zendframework/zend-session:2.1.6-p2+tuxcare` },
     { title: 'composer.json', content: zendsessionjson }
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

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?q=zendframework) — Track vulnerability fixes and updates
* ![](/images/bolt.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?q=zendframework) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?q=zendframework%2Fzendframework) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_php/zendframework/) — Vulnerability Exploitability eXchange feed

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

const zf1json =
`{
    "require": {
        "zendframework/zendframework1": "1.12.10-p1+tuxcare"
    }
}`

const zf2json =
`{
    "require": {
        "zendframework/zendframework": "2.4.13-p1+tuxcare"
    }
}`

const zendformjson =
`{
    "require": {
        "zendframework/zend-form": "2.1.6-p1+tuxcare"
    }
}`

const zendhttpjson =
`{
    "require": {
        "zendframework/zend-http": "2.5.6-p2+tuxcare"
    }
}`

const zendviewjson =
`{
    "require": {
        "zendframework/zend-view": "2.1.6-p1+tuxcare"
    }
}`

const zendsessionjson =
`{
    "require": {
        "zendframework/zend-session": "2.1.6-p2+tuxcare"
    }
}`

</script>
