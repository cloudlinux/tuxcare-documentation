# Laravel

Endless Lifecycle Support (ELS) for Laravel from TuxCare provides security fixes for Laravel framework versions that have reached their end-of-life. With ELS, you can continue running your Laravel applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* **Laravel** 5.4.36, 5.5.50, 5.6.40, 5.7.29, 5.8.38, 6.20.45, 7.30.7, 8.12.0, 8.12.1, 8.12.2, 8.12.3, 8.83.29, 9.52.21, 10.48.28, 10.48.29, 10.50.2, 11.44.0, 11.51.0, 12.58.0
* **Illuminate View** 5.4.36
* **Illuminate Database** 5.4.36
* **Illuminate Http** 5.8.36
* **Illuminate Session** 5.8.36
* **Laravel Slack Notification Channel** 1.0.3
* **Laravel Nexmo Notification Channel** 1.0.1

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

4. Install Laravel components

   Install the TuxCare-maintained Laravel or Illuminate release that matches your project:

   <TableTabs label="Choose package: ">

   <template #Laravel>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require laravel/framework:10.48.28-p2+tuxcare` },
     { title: 'composer.json', content: laraveljson }
   ]" />

   </template>

   <template #Illuminate_View>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require illuminate/view:5.4.36-p1+tuxcare` },
     { title: 'composer.json', content: illuminatejson }
   ]" />

   </template>

   <template #Illuminate_Database>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require illuminate/database:5.4.36-p2+tuxcare` },
     { title: 'composer.json', content: illuminateDbJson }
   ]" />

   </template>

   <template #Illuminate_Http>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require illuminate/http:v5.8.36-p1+tuxcare` },
     { title: 'composer.json', content: illuminateHttpJson }
   ]" />

   </template>

   <template #Illuminate_Session>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require illuminate/session:v5.8.36-p1+tuxcare` },
     { title: 'composer.json', content: illuminateSessionJson }
   ]" />

   </template>

   <template #Laravel_Slack_Notification_Channel>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require laravel/slack-notification-channel:v1.0.3-p2+tuxcare` },
     { title: 'composer.json', content: slackChannelJson }
   ]" />

   </template>

   <template #Laravel_Nexmo_Notification_Channel>

   <CodeTabs :tabs="[
     { title: 'Composer CLI', content: `composer require laravel/nexmo-notification-channel:v1.0.1-p2+tuxcare` },
     { title: 'composer.json', content: nexmoChannelJson }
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

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Laravel) — Track vulnerability fixes and updates
* ![](/images/bolt.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=Laravel) — Patched versions and changelogs
* ![](/images/box.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?q=Laravel&ecosystem=php) — Components covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_php/laravel/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#PHP) — Upgrade a Composer package to a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — Software Bill of Materials, exploitability status and GPG signature verification
* ![](/images/book-alt.webp) [Endless Lifecycle Support for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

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

const laraveljson =
`{
    "require": {
        "laravel/framework": "10.48.28-p2+tuxcare"
    }
}`

const illuminatejson =
`{
    "require": {
        "illuminate/view": "5.4.36-p1+tuxcare"
    }
}`

const illuminateDbJson =
`{
    "require": {
        "illuminate/database": "5.4.36-p2+tuxcare"
    }
}`

const illuminateHttpJson =
`{
    "require": {
        "illuminate/http": "v5.8.36-p1+tuxcare"
    }
}`

const illuminateSessionJson =
`{
    "require": {
        "illuminate/session": "v5.8.36-p1+tuxcare"
    }
}`

const slackChannelJson =
`{
    "require": {
        "laravel/slack-notification-channel": "v1.0.3-p2+tuxcare"
    }
}`

const nexmoChannelJson =
`{
    "require": {
        "laravel/nexmo-notification-channel": "v1.0.1-p2+tuxcare"
    }
}`

</script>
