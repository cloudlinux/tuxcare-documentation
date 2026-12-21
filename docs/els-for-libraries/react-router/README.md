# react-router

Endless Lifecycle Support (ELS) for react-router from TuxCare provides security fixes for react-router versions that have reached their end of life. With ELS, you can continue running react-router applications without vulnerability concerns, even after official support has ended.

## Supported Versions

TuxCare publishes react-router packages under the `@els-js` scope. For example, `@els-js/react-router-dom` replaces `react-router-dom`.

| Package | Versions |
| --- | --- |
| react-router | 1.0.5, 1.1.0, 1.2.1, 1.3.0, 1.3.1, 1.3.3, 1.4.0, 1.8.0, 1.9.0, 1.10.0, 1.14.2, 1.15.0, 1.15.1, 1.16.1, 1.17.1, 1.21.1, 1.22.0, 1.23.2, 1.23.4, 6.0.2, 6.1.1, 6.2.2, 6.3.0, 6.4.5, 6.5.0, 6.6.2, 6.8.2, 6.9.0, 6.14.2, 6.15.0, 6.16.0, 6.17.0, 6.21.3, 6.23.1, 6.24.1, 6.28.2, 6.29.0, 6.30.3, 6.30.4, 6.30.6, 7.5.1, 7.6.0, 7.12.0, 7.13.1, 7.14.1, 7.14.2, 7.15.0, 7.15.1, 7.16.0, 7.17.0, 7.18.1, 7.18.4, 8.0.1, 8.1.0, 8.2.0, 8.3.0, 8.3.1, 8.4.0 |
| react-router-architect | 7.6.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| react-router-cloudflare | 7.6.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| react-router-dev | 7.5.1, 7.6.0, 7.17.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| react-router-dom | 6.3.0, 6.14.2, 6.30.3, 6.30.4, 6.30.6, 7.5.1, 7.6.0, 7.13.1, 7.14.1, 7.14.2, 7.15.0, 7.15.1, 7.17.0, 7.18.1 |
| react-router-dom-v5-compat | 6.3.0, 6.14.2, 6.30.4, 6.30.6 |
| react-router-express | 7.6.0, 7.17.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| react-router-fs-routes | 7.6.0, 7.17.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| react-router-native | 6.3.0, 6.14.2, 6.30.3, 6.30.6 |
| react-router-node | 7.6.0, 7.17.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| react-router-remix-routes-option-adapter | 7.6.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| react-router-serve | 7.6.0, 7.17.0, 8.0.1, 8.1.0, 8.2.0, 8.4.0 |
| remix-run-router | 1.0.5, 1.1.0, 1.2.1, 1.3.0, 1.3.1, 1.3.3, 1.4.0, 1.6.2, 1.7.2, 1.8.0, 1.9.0, 1.10.0, 1.14.2, 1.15.0, 1.15.1, 1.15.3, 1.16.1, 1.17.1, 1.21.1, 1.22.0, 1.23.0, 1.23.2, 1.23.3, 1.23.4 |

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

   Navigate to the root directory of your react-router project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-react-router-project/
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

   Update your `package.json` file to replace react-router dependencies with TuxCare-maintained packages. You can do this in two ways:

   * **Option 1: Manual update**

     Manually update your `package.json` file by replacing your react-router dependencies with the TuxCare packages. This method gives you full control over which packages to update.

     <TableTabs label="Choose react-router version: " :labels="{ 'react_router_6.3.0': 'react-router 6.3.0', 'react_router_6.30.3': 'react-router 6.30.3', 'react_router_6.30.6': 'react-router 6.30.6', 'react_router_7.5.1': 'react-router 7.5.1' }" >

      <template #react_router_6.3.0>

      ```text
      "dependencies": {
        "react-router": "npm:@els-js/react-router@>=6.3.0-tuxcare.1"
      },
      "overrides": {
        "react-router@6.3.0": "npm:@els-js/react-router@>=6.3.0-tuxcare.1"
      }
      ```

      </template>

      <template #react_router_6.30.3>

      ```text
      "dependencies": {
        "react-router": "npm:@els-js/react-router@>=6.30.3-tuxcare.1"
      },
      "overrides": {
        "react-router@6.30.3": "npm:@els-js/react-router@>=6.30.3-tuxcare.1"
      }
      ```

      </template>

      <template #react_router_6.30.6>

      ```text
      "dependencies": {
        "react-router": "npm:@els-js/react-router@>=6.30.6-tuxcare.1"
      },
      "overrides": {
        "react-router@6.30.6": "npm:@els-js/react-router@>=6.30.6-tuxcare.1"
      }
      ```

      </template>

      <template #react_router_7.5.1>

      ```text
      "dependencies": {
        "react-router": "npm:@els-js/react-router@>=7.5.1-tuxcare.1"
      },
      "overrides": {
        "react-router@7.5.1": "npm:@els-js/react-router@>=7.5.1-tuxcare.1"
      }
      ```

      </template>

     </TableTabs>

   * **Option 2: TuxCare Patcher (Automated)**

     Install the Patcher globally and run it. The TuxCare Patcher automatically detects the react-router version in your `package.json` and updates your `dependencies` and `overrides` to use the corresponding TuxCare `@els-js/*` packages.

     ```text
     npm install -g @els-js/tuxcare-patcher --userconfig ./.npmrc
     tuxcare-patch-js
     ```

     The patcher will update your `package.json`, for example, from:

     ```text
     "dependencies": {
       "react-router": "^7.5.1"
     }
     ```

     to:

     ```text
     "dependencies": {
       "react-router": "npm:@els-js/react-router@>=7.5.1-tuxcare.1"
     },
     "overrides": {
       "react-router@7.5.1": "npm:@els-js/react-router@>=7.5.1-tuxcare.1"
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

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for react-router repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?q=react-router) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?q=react-router) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?package=react-router&ecosystem=javascript) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/react-router/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

