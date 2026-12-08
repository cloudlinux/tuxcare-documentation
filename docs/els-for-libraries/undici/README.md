# undici

Endless Lifecycle Support (ELS) for undici from TuxCare provides security fixes for undici versions that have reached their end of life. With ELS, you can continue running undici applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* undici 5.5.1, 5.23.0, 5.25.3, 5.26.5, 5.28.4, 5.28.5, 5.29.0, 6.11.1, 6.19.5, 6.19.7, 6.20.0, 6.21.3, 6.23.0, 6.24.1, 6.25.0, 6.26.0, 6.27.0, 6.28.0, 6.28.1, 7.14.0, 7.18.2, 7.19.2, 7.21.0, 7.22.0, 7.24.4, 7.24.8, 7.25.0, 7.27.2, 7.28.0, 7.29.0, 7.29.1, 7.30.0, 8.3.0, 8.4.1, 8.5.0, 8.6.0, 8.7.0, 8.8.0, 8.9.0, 8.10.1, 8.10.2, 8.11.1, 8.11.2

## Installation

<ELSBadge heading>Docker compatible</ELSBadge>

:::tip Have a SecureChain token?
Follow the [SecureChain installation instructions](https://sc.tuxcare.cloud/guide/developer) instead — the steps below are for username & password access.
:::

<ELSPrerequisites>

* **npm** package manager installed
* TuxCare registry token — contact [sales@tuxcare.com](mailto:sales@tuxcare.com)
* To browse available artifacts, visit TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_js) and click Sign in in the top right corner. You may need to refresh the page after logging in.

</ELSPrerequisites>

<ELSSteps>

1. **Create or update the .npmrc file**

   Navigate to the root directory of your undici project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-undici-project/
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

   Update your `package.json` file to replace undici dependencies with TuxCare-maintained packages. You can do this in two ways:

   * **Option 1: Manual update**

     Manually update your `package.json` file by replacing your undici dependencies with the TuxCare packages. This method gives you full control over which packages to update.

     <TableTabs label="Choose undici version: " >

      <template #undici_5.28.5>

      ```text
      "dependencies": {
        "undici": "npm:@els-js/undici@>=5.28.5-tuxcare.1"
      },
      "overrides": {
        "undici@5.28.5": "npm:@els-js/undici@>=5.28.5-tuxcare.1"
      }
      ```

      </template>

      <template #undici_5.29.0>

      ```text
      "dependencies": {
        "undici": "npm:@els-js/undici@>=5.29.0-tuxcare.1"
      },
      "overrides": {
        "undici@5.29.0": "npm:@els-js/undici@>=5.29.0-tuxcare.1"
      }
      ```

      </template>

     </TableTabs>

   * **Option 2: TuxCare Patcher (Automated)**

     Install the Patcher globally and run it. The TuxCare Patcher automatically detects the undici version in your `package.json` and updates your `dependencies` and `overrides` to use the corresponding TuxCare `@els-js/*` packages.

     ```text
     npm install -g @els-js/tuxcare-patcher --userconfig ./.npmrc
     tuxcare-patch-js
     ```

     The patcher will update your `package.json`, for example, from:

     ```text
     "dependencies": {
       "undici": "^5.28.5"
     }
     ```

     to:

     ```text
     "dependencies": {
       "undici": "npm:@els-js/undici@>=5.28.5-tuxcare.1"
     },
     "overrides": {
       "undici@5.28.5": "npm:@els-js/undici@>=5.28.5-tuxcare.1"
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

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for undici repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=undici) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=undici) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?package=undici&ecosystem=javascript) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/undici/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — Software Bill of Materials, exploitability status and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

