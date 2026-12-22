# AngularJS

Endless Lifecycle Support (ELS) for AngularJS from TuxCare provides security fixes for AngularJS versions that have reached their end of life. With ELS, you can continue running AngularJS applications without vulnerability concerns, even after official support has ended.

## Supported Versions

ELS for AngularJS covers the 1.4 through 1.8 release lines. Select a line to see the releases TuxCare patches for it and the packages each release covers.

<!-- els:angularjs-packages:start -->

<TableTabs label="Choose AngularJS version: ">

<template #AngularJS_1.8>

::: light-code

```text
AngularJS 1.8

Releases 1.8.3
  angular-aria
  angular-cookies
  angular-i18n
  angular-loader
  angular-message-format
  angular-messages
  angular-parse-ext
  angular-resource

Releases 1.8.2, 1.8.3
  angular
  angular-animate
  angular-mocks
  angular-route
  angular-sanitize
  angular-touch
```

:::

</template>

<template #AngularJS_1.7>

::: light-code

```text
AngularJS 1.7

Releases 1.7.9
  angular
  angular-resource
```

:::

</template>

<template #AngularJS_1.6>

::: light-code

```text
AngularJS 1.6

Releases 1.6.10
  angular
  angular-resource
  angular-sanitize
```

:::

</template>

<template #AngularJS_1.5>

::: light-code

```text
AngularJS 1.5

Releases 1.5.11
  angular-animate
  angular-cookies
  angular-i18n
  angular-message-format
  angular-messages
  angular-resource
  angular-route
  angular-sanitize

Releases 1.5.10, 1.5.11
  angular
```

:::

</template>

<template #AngularJS_1.4>

::: light-code

```text
AngularJS 1.4

Releases 1.4.4, 1.4.7
  angular
```

:::

</template>

</TableTabs>

<!-- els:angularjs-packages:end -->

## Installation

<ELSBadge heading>Docker compatible</ELSBadge>

:::tip Have a SecureChain token?
Follow the [TuxCare registry guide](https://sc.tuxcare.cloud/guide/registry) instead. The steps below work only with an ELS token.
:::

<ELSPrerequisites>

* **npm** package manager installed
* TuxCare registry token — contact [sales@tuxcare.com](mailto:sales@tuxcare.com)
* To browse available artifacts, visit TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_js) and click Sign in in the top right corner. You may need to refresh the page after logging in.
* Coming from another security-patch provider? Remove its entries from `.npmrc` and `package.json` first — see [Switching from Another Provider](/els-for-libraries/managing-els-repository/#switching-from-another-provider)

</ELSPrerequisites>

<ELSSteps>

1. **Create or update the .npmrc file**

   Navigate to the root directory of your AngularJS project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-angularjs-project/
   ├── node_modules/
   ├── package.json
   ├── .npmrc         ⚠️ ← Create it here
   └── package-lock.json
   ```

2. **Configure the npm registry**

   Use an editor of your choice (e.g., VS Code) to add the following registry address lines to the `.npmrc` file:

   ```text
   registry=https://registry.npmjs.org/
   @els-js:registry=https://nexus.repo.tuxcare.com/repository/els_js/
   //nexus.repo.tuxcare.com/repository/els_js/:_auth=${TOKEN}
   ```

   :::warning
   Replace `${TOKEN}` with the token you received from [sales@tuxcare.com](mailto:sales@tuxcare.com).
   :::

3. **Update dependencies**

   Manually update your `package.json` file by replacing AngularJS dependencies with TuxCare-maintained packages.

     <TableTabs label="Choose AngularJS version: " >

      <template #AngularJS_1.4.4>

      ```text
      "dependencies": {
          "angular": "npm:@els-js/angular@>=1.4.4-tuxcare.1"
      },
      "overrides": {
          "angular@1.4.4": "npm:@els-js/angular@>=1.4.4-tuxcare.1"
      }
      ```

      </template>

      <template #AngularJS_1.5.10>

      ```text
      "dependencies": {
          "angular": "npm:@els-js/angular@>=1.5.10-tuxcare.1"
      },
      "overrides": {
          "angular@1.5.10": "npm:@els-js/angular@>=1.5.10-tuxcare.1"
      }
      ```

      </template>

      <template #AngularJS_1.5.11>

      ```text
      "dependencies": {
          "angular": "npm:@els-js/angular@>=1.5.11-tuxcare.1"
      },
      "overrides": {
          "angular@1.5.11": "npm:@els-js/angular@>=1.5.11-tuxcare.1"
      }
      ```

      </template>

      <template #AngularJS_1.6.10>

      ```text
      "dependencies": {
          "angular": "npm:@els-js/angular@>=1.6.10-tuxcare.1"
      },
      "overrides": {
          "angular@1.6.10": "npm:@els-js/angular@>=1.6.10-tuxcare.1"
      }
      ```

      </template>

      <template #AngularJS_1.7.9>

      ```text
      "dependencies": {
          "angular": "npm:@els-js/angular@>=1.7.9-tuxcare.1"
      },
      "overrides": {
          "angular@1.7.9": "npm:@els-js/angular@>=1.7.9-tuxcare.1"
      }
      ```

      </template>

      <template #AngularJS_1.8.2>

      ```text
      "dependencies": {
          "angular": "npm:@els-js/angular@>=1.8.2-tuxcare.1"
      },
      "overrides": {
          "angular@1.8.2": "npm:@els-js/angular@>=1.8.2-tuxcare.1"
      }
      ```

      </template>

      <template #AngularJS_1.8.3>

      ```text
      "dependencies": {
          "angular": "npm:@els-js/angular@>=1.8.3-tuxcare.1"
      },
      "overrides": {
          "angular@1.8.3": "npm:@els-js/angular@>=1.8.3-tuxcare.1"
      }
      ```

      </template>

     </TableTabs>

4. **Refresh the project dependencies**

   Remove `node_modules`, `package-lock.json`, and clear the npm cache:

   ```text
   rm -rf node_modules package-lock.json && npm cache clean --force
   ```

   Install dependencies:

   ```text
   npm install
   ```

   The token for the TuxCare repository is automatically picked up from your `.npmrc` file.

5. **Verify the setup**

   Use npm to list the project's dependencies and confirm that npm resolves TuxCare packages correctly:

   ```text
   npm list
   ```

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for AngularJS repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Angular) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=Angular) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?q=AngularJS&ecosystem=javascript&sort=desc) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/angular/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

