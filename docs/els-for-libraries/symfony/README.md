# Symfony

Endless Lifecycle Support (ELS) for Symfony components such as Symfony Process, Symfony HttpFoundation from TuxCare provides security fixes for Symfony component versions that have reached their end-of-life. With ELS, you can continue running your applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* **Symfony Process** 3.4.47, 4.4.44, 5.4.45, 5.4.47, 6.4.13
* **Symfony ErrorHandler** 7.4.8
* **Symfony HttpClient** 5.4.49, 5.4.54, 6.0.20
* **Symfony HttpFoundation** 2.8.52, 3.4.47, 4.4.49, 5.4.50, 5.4.54, 6.4.35, 7.4.8
* **Symfony HttpKernel** 3.4.49, 4.4.51, 5.4.51, 5.4.53, 6.4.38, 7.4.10
* **Symfony Mailer** 6.4.34, 7.4.8
* **Symfony Mime** 5.4.45, 6.4.37, 7.4.9
* **Symfony Routing** 3.4.47, 4.4.44, 5.4.48, 5.4.54, 6.4.37, 7.4.9
* **Symfony Validator** 3.4.47, 4.4.48, 5.4.54
* **Symfony Yaml** 2.8.52, 3.4.47, 4.4.45
* **Symfony Polyfill Intl IDN** 1.30.0
* **Symfony PSR HTTP Message Bridge** 1.1.2, 1.2.0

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

   <template #Symfony_Process>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/process:6.4.13-p2+tuxcare` },
     { title: 'composer.json', content: processjson }
   ]" />

   </template>

   <template #Symfony_HttpClient>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/http-client:v6.0.20-p1+tuxcare` },
     { title: 'composer.json', content: httpclientjson }
   ]" />

   </template>

   <template #Symfony_HttpFoundation>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/http-foundation:4.4.49-p2+tuxcare` },
     { title: 'composer.json', content: httpfoundationjson }
   ]" />

   </template>

   <template #Symfony_HttpKernel>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/http-kernel:7.4.10-p1+tuxcare` },
     { title: 'composer.json', content: httpkerneljson }
   ]" />

   </template>

   <template #Symfony_Mailer>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/mailer:6.4.34-p1+tuxcare` },
     { title: 'composer.json', content: mailerjson }
   ]" />

   </template>

   <template #Symfony_Mime>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/mime:7.4.9-p1+tuxcare` },
     { title: 'composer.json', content: mimejson }
   ]" />

   </template>

   <template #Symfony_Routing>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/routing:7.4.9-p1+tuxcare` },
     { title: 'composer.json', content: routingjson }
   ]" />

   </template>

   <template #Symfony_Yaml>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/yaml:4.4.45-p1+tuxcare` },
     { title: 'composer.json', content: yamljson }
   ]" />

   </template>

   <template #Symfony_Polyfill_Intl_IDN>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/polyfill-intl-idn:v1.30.0-p1+tuxcare` },
     { title: 'composer.json', content: polyfillintlidnjson }
   ]" />

   </template>

   <template #Symfony_PSR_HTTP_Message_Bridge>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require symfony/psr-http-message-bridge:v1.1.2-p2+tuxcare` },
     { title: 'composer.json', content: psrhttpmessagebridgejson }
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

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Symfony) — Track vulnerability fixes and updates
* ![](/images/bolt.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=Symfony) — Patched versions and changelogs
* ![](/images/box.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?q=Symfony&ecosystem=php) — Components covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_php/symfony/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#PHP) — Upgrade a Composer package to a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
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

const processjson =
`{
    "require": {
        "symfony/process": "6.4.13-p2+tuxcare"
    }
}`

const httpfoundationjson =
`{
    "require": {
        "symfony/http-foundation": "4.4.49-p2+tuxcare"
    }
}`

const httpclientjson =
`{
    "require": {
        "symfony/http-client": "v6.0.20-p1+tuxcare"
    }
}`

const httpkerneljson =
`{
    "require": {
        "symfony/http-kernel": "7.4.10-p1+tuxcare"
    }
}`

const mailerjson =
`{
    "require": {
        "symfony/mailer": "6.4.34-p1+tuxcare"
    }
}`

const mimejson =
`{
    "require": {
        "symfony/mime": "7.4.9-p1+tuxcare"
    }
}`

const routingjson =
`{
    "require": {
        "symfony/routing": "7.4.9-p1+tuxcare"
    }
}`

const yamljson =
`{
    "require": {
        "symfony/yaml": "4.4.45-p1+tuxcare"
    }
}`

const polyfillintlidnjson =
`{
    "require": {
        "symfony/polyfill-intl-idn": "v1.30.0-p1+tuxcare"
    }
}`

const psrhttpmessagebridgejson =
`{
    "require": {
        "symfony/psr-http-message-bridge": "v1.1.2-p2+tuxcare"
    }
}`

</script>
