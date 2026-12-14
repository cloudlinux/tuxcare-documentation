# PostCSS

Endless Lifecycle Support (ELS) for PostCSS from TuxCare provides security fixes for PostCSS versions that have reached their end of life. With ELS, you can continue running PostCSS applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* PostCSS 4.1.16, 5.2.18, 6.0.1, 6.0.23, 7.0.14, 7.0.17, 7.0.21, 7.0.32, 7.0.36, 7.0.39, 8.2.9, 8.2.13, 8.2.15, 8.3.6, 8.3.9, 8.4.5, 8.4.14, 8.4.17, 8.4.21, 8.4.29, 8.4.31, 8.4.32, 8.4.33, 8.4.35, 8.4.38, 8.4.41, 8.4.47, 8.4.49, 8.5.1, 8.5.2, 8.5.3, 8.5.5, 8.5.6, 8.5.9, 8.5.12, 8.5.14, 8.5.15, 8.5.16, 8.5.17, 8.5.18, 8.5.19, 8.5.20, 8.5.21, 8.5.22

## Installation

<ELSBadge heading>Docker compatible</ELSBadge>

:::tip Have a SecureChain token?
Follow the [TuxCare registry guide](https://sc.tuxcare.cloud/guide/registry) instead. The steps below work only with an ELS token.
:::

<ELSPrerequisites>

* **npm** package manager installed
* TuxCare registry token — contact [sales@tuxcare.com](mailto:sales@tuxcare.com)
* To browse available artifacts, visit TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_js) and click Sign in in the top right corner. You may need to refresh the page after logging in.

</ELSPrerequisites>

<ELSSteps>

1. **Create or update the .npmrc file**

   Navigate to the root directory of your PostCSS project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-postcss-project/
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

   Update your `package.json` file to replace PostCSS dependencies with TuxCare-maintained packages. You can do this in two ways:

   * **Option 1: Manual update**

     Manually update your `package.json` file by replacing your PostCSS dependencies with the TuxCare packages. This method gives you full control over which packages to update.

     <TableTabs label="Choose PostCSS version: " >

      <template #postcss_5.2.18>

      ```text
      "dependencies": {
        "postcss": "npm:@els-js/postcss@>=5.2.18-tuxcare.1"
      },
      "overrides": {
        "postcss@5.2.18": "npm:@els-js/postcss@>=5.2.18-tuxcare.1"
      }
      ```

      </template>

      <template #postcss_6.0.23>

      ```text
      "dependencies": {
        "postcss": "npm:@els-js/postcss@>=6.0.23-tuxcare.1"
      },
      "overrides": {
        "postcss@6.0.23": "npm:@els-js/postcss@>=6.0.23-tuxcare.1"
      }
      ```

      </template>

      <template #postcss_7.0.39>

      ```text
      "dependencies": {
        "postcss": "npm:@els-js/postcss@>=7.0.39-tuxcare.1"
      },
      "overrides": {
        "postcss@7.0.39": "npm:@els-js/postcss@>=7.0.39-tuxcare.1"
      }
      ```

      </template>

      <template #postcss_8.3.6>

      ```text
      "dependencies": {
        "postcss": "npm:@els-js/postcss@>=8.3.6-tuxcare.1"
      },
      "overrides": {
        "postcss@8.3.6": "npm:@els-js/postcss@>=8.3.6-tuxcare.1"
      }
      ```

      </template>

     </TableTabs>

   * **Option 2: TuxCare Patcher (Automated)**

     Install the Patcher globally and run it. The TuxCare Patcher automatically detects the PostCSS version in your `package.json` and updates your `dependencies` and `overrides` to use the corresponding TuxCare `@els-js/*` packages.

     ```text
     npm install -g @els-js/tuxcare-patcher --userconfig ./.npmrc
     tuxcare-patch-js
     ```

     The patcher will update your `package.json`, for example, from:

     ```text
     "dependencies": {
       "postcss": "^8.3.6"
     }
     ```

     to:

     ```text
     "dependencies": {
       "postcss": "npm:@els-js/postcss@>=8.3.6-tuxcare.1"
     },
     "overrides": {
       "postcss@8.3.6": "npm:@els-js/postcss@>=8.3.6-tuxcare.1"
     }
     ```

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

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for PostCSS repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?q=postcss) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?q=postcss) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?package=postcss&ecosystem=javascript) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/postcss/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

