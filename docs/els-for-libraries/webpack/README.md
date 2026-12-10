# webpack

Endless Lifecycle Support (ELS) for webpack from TuxCare provides security fixes for webpack versions that have reached their end of life. With ELS, you can continue running webpack applications without vulnerability concerns, even after official support has ended.

## Supported Versions

TuxCare publishes webpack packages under the `@els-js` scope. For example, `@els-js/loader-utils` replaces `loader-utils`.

| Package | Versions |
| --- | --- |
| webpack | 5.1.0, 5.3.0, 5.10.0, 5.11.0, 5.12.1, 5.12.3, 5.19.0, 5.31.2, 5.37.1, 5.38.1, 5.40.0, 5.50.0, 5.55.0, 5.64.1, 5.64.4, 5.65.0, 5.67.0, 5.68.0, 5.71.0, 5.72.0, 5.72.1, 5.74.0, 5.75.0, 5.76.0, 5.76.1, 5.82.1, 5.88.1, 5.88.2, 5.89.0, 5.90.3, 5.91.0, 5.92.1, 5.93.0, 5.94.0, 5.95.0, 5.97.1, 5.98.0, 5.99.8, 5.99.9, 5.100.2, 5.103.0 |
| loader-utils | 0.2.17, 1.1.0, 1.2.3, 1.4.0, 2.0.0 |
| webpack-bundle-analyzer | 2.13.1, 3.1.0 |
| webpack-dev-middleware | 1.10.2, 1.11.0, 1.12.0, 1.12.2, 2.0.6, 3.0.1, 3.4.0, 3.5.1, 3.7.2, 3.7.3, 4.3.0, 5.0.0, 5.3.0, 5.3.3, 5.3.4, 6.0.1, 6.1.2, 6.1.3, 7.4.2, 7.4.5, 8.0.3, 8.1.1, 8.2.0 |
| webpack-subresource-integrity | 1.4.0, 1.4.1 |

## Installation

<ELSBadge heading>Docker compatible</ELSBadge>

:::tip Have a SecureChain token?
Follow the [SecureChain installation instructions](https://sc.tuxcare.cloud/guide/start) instead. The steps below work only with an ELS token.
:::

<ELSPrerequisites>

* **npm** package manager installed
* TuxCare registry token — contact [sales@tuxcare.com](mailto:sales@tuxcare.com)
* To browse available artifacts, visit TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_js) and click Sign in in the top right corner. You may need to refresh the page after logging in.

</ELSPrerequisites>

<ELSSteps>

1. **Create or update the .npmrc file**

   Navigate to the root directory of your webpack project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-webpack-project/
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

   Update your `package.json` file to replace webpack dependencies with TuxCare-maintained packages. You can do this in two ways:

   * **Option 1: Manual update**

     Manually update your `package.json` file by replacing your webpack dependencies with the TuxCare packages. This method gives you full control over which packages to update.

     <TableTabs label="Choose webpack version: " >

      <template #webpack_5.55.0>

      ```text
      "dependencies": {
        "webpack": "npm:@els-js/webpack@>=5.55.0-tuxcare.1"
      },
      "overrides": {
        "webpack@5.55.0": "npm:@els-js/webpack@>=5.55.0-tuxcare.1"
      }
      ```

      </template>

      <template #webpack_5.76.1>

      ```text
      "dependencies": {
        "webpack": "npm:@els-js/webpack@>=5.76.1-tuxcare.1"
      },
      "overrides": {
        "webpack@5.76.1": "npm:@els-js/webpack@>=5.76.1-tuxcare.1"
      }
      ```

      </template>

     </TableTabs>

   * **Option 2: TuxCare Patcher (Automated)**

     Install the Patcher globally and run it. The TuxCare Patcher automatically detects the webpack version in your `package.json` and updates your `dependencies` and `overrides` to use the corresponding TuxCare `@els-js/*` packages.

     ```text
     npm install -g @els-js/tuxcare-patcher --userconfig ./.npmrc
     tuxcare-patch-js
     ```

     The patcher will update your `package.json`, for example, from:

     ```text
     "dependencies": {
       "webpack": "^5.76.1"
     }
     ```

     to:

     ```text
     "dependencies": {
       "webpack": "npm:@els-js/webpack@>=5.76.1-tuxcare.1"
     },
     "overrides": {
       "webpack@5.76.1": "npm:@els-js/webpack@>=5.76.1-tuxcare.1"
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

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for webpack repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=webpack) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=webpack) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?package=webpack&ecosystem=javascript) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/webpack/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

