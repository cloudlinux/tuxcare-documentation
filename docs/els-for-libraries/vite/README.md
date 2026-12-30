# Vite

Endless Lifecycle Support (ELS) for Vite from TuxCare provides security fixes for Vite versions that have reached their end of life. With ELS, you can continue running Vite applications without vulnerability concerns, even after official support has ended.

## Supported Versions

TuxCare publishes Vite packages under the `@els-js` scope. For example, `@els-js/vite-node` replaces `vite-node`.

| Package | Versions |
| --- | --- |
| vite | 2.9.18, 3.2.11, 4.0.4, 4.1.5, 4.2.1, 4.3.9, 4.4.6, 4.4.9, 4.5.0, 4.5.3, 4.5.5, 4.5.14, 5.0.0-beta.7, 5.0.5, 5.0.12, 5.0.13, 5.1.1, 5.1.6, 5.2.11, 5.4.7, 5.4.8, 5.4.10, 5.4.11, 5.4.12, 5.4.14, 5.4.19, 5.4.20, 5.4.21, 6.3.5, 6.4.2, 6.4.3, 6.4.4, 6.4.5, 7.2.6, 7.3.1, 7.3.2, 7.3.3, 7.3.6, 8.0.8, 8.0.9, 8.0.10, 8.0.12, 8.0.13, 8.0.14, 8.0.15, 8.0.16, 8.1.3, 8.1.4, 8.1.5, 8.1.6 |
| launch-editor | 2.2.1, 2.6.0, 2.6.1, 2.9.1, 2.12.0, 2.13.1, 2.13.2 |
| vite-node | 0.28.5, 1.6.1, 2.0.5, 2.1.9, 3.2.4 |
| vite-plus | 0.1.22, 0.2.2, 0.2.6, 0.2.8, 0.2.9, 0.3.0, 0.3.1, 0.3.2 |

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

   Navigate to the root directory of your Vite project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-vite-project/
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

   Update your `package.json` file to replace Vite dependencies with TuxCare-maintained packages. You can do this in two ways:

   * **Option 1: Manual update**

     Manually update your `package.json` file by replacing your Vite dependencies with the TuxCare packages. This method gives you full control over which packages to update.

     ```text
     "dependencies": {
       "vite": "npm:@els-js/vite@>=4.5.5-tuxcare.1"
     },
     "overrides": {
       "vite@4.5.5": "npm:@els-js/vite@>=4.5.5-tuxcare.1"
     }
     ```

   * **Option 2: TuxCare Patcher (Automated)**

     Install the Patcher globally and run it. The TuxCare Patcher automatically detects the Vite version in your `package.json` and updates your `dependencies` and `overrides` to use the corresponding TuxCare `@els-js/*` packages.

     ```text
     npm install -g @els-js/tuxcare-patcher --userconfig ./.npmrc
     tuxcare-patch-js
     ```

     The patcher will update your `package.json`, for example, from:

     ```text
     "dependencies": {
       "vite": "^4.5.5"
     }
     ```

     to:

     ```text
     "dependencies": {
       "vite": "npm:@els-js/vite@>=4.5.5-tuxcare.1"
     },
     "overrides": {
       "vite@4.5.5": "npm:@els-js/vite@>=4.5.5-tuxcare.1"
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

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for Vite repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?q=vite) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=Vite) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?package=vite&ecosystem=javascript) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/vite/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

