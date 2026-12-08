# YUI

Endless Lifecycle Support (ELS) for YUI from TuxCare provides security fixes for YUI versions that have reached their end of life. With ELS, you can continue running YUI applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* YUI 2.9.0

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

   Navigate to the root directory of your YUI project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-yui-project/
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

   Update your `package.json` file to replace YUI dependencies with TuxCare-maintained packages:

   ```text
   "dependencies": {
     "yui2": "npm:@els-js/yui2@>=2.9.0-tuxcare.1"
   },
   "overrides": {
     "yui2@2.9.0": "npm:@els-js/yui2@>=2.9.0-tuxcare.1"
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

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for YUI repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?q=yui) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?q=yui) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?package=yui2&ecosystem=javascript) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/yui2/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — Software Bill of Materials, exploitability status and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

