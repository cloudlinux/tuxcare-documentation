# JSON Web Token (JWT)

Endless Lifecycle Support (ELS) for JSON Web Token from TuxCare provides security fixes for JSON Web Token versions that have reached their end of life. With ELS, you can continue running JSON Web Token applications without vulnerability concerns, even after official support has ended.

## Supported Versions

* JSON Web Token 0.1.0, 0.3.0, 0.4.0, 0.4.1, 5.4.0, 7.1.6, 8.5.1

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

   Navigate to the root directory of your JSON Web Token (JWT) project and create a `.npmrc` file or update it if it already exists.

   **Example:**

   ```text
   my-jsonwebtoken-project/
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

   Update your `package.json` file to replace JSON Web Token dependencies with TuxCare-maintained packages. You can do this in two ways:

   * **Option 1: Manual update**

     Manually update your `package.json` file by replacing your JSON Web Token dependencies with the TuxCare packages. This method gives you full control over which packages to update.

     <TableTabs label="Choose JSON Web Token version: " >

      <template #JSON_Web_Token_0.1.0>

      ```text
      "dependencies": {
        "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=0.1.0-tuxcare.1"
      },
      "overrides": {
        "jsonwebtoken@0.1.0": "npm:@els-js/jsonwebtoken@>=0.1.0-tuxcare.1"
      }
      ```

      </template>

      <template #JSON_Web_Token_0.3.0>

      ```text
      "dependencies": {
        "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=0.3.0-tuxcare.1"
      },
      "overrides": {
        "jsonwebtoken@0.3.0": "npm:@els-js/jsonwebtoken@>=0.3.0-tuxcare.1"
      }
      ```

      </template>

      <template #JSON_Web_Token_0.4.0>

      ```text
      "dependencies": {
        "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=0.4.0-tuxcare.1"
      },
      "overrides": {
        "jsonwebtoken@0.4.0": "npm:@els-js/jsonwebtoken@>=0.4.0-tuxcare.1"
      }
      ```

      </template>

      <template #JSON_Web_Token_0.4.1>

      ```text
      "dependencies": {
        "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=0.4.1-tuxcare.1"
      },
      "overrides": {
        "jsonwebtoken@0.4.1": "npm:@els-js/jsonwebtoken@>=0.4.1-tuxcare.1"
      }
      ```

      </template>

      <template #JSON_Web_Token_5.4.0>

      ```text
      "dependencies": {
        "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=5.4.0-tuxcare.1"
      },
      "overrides": {
        "jsonwebtoken@5.4.0": "npm:@els-js/jsonwebtoken@>=5.4.0-tuxcare.1"
      }
      ```

      </template>

      <template #JSON_Web_Token_7.1.6>

      ```text
      "dependencies": {
        "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=7.1.6-tuxcare.1"
      },
      "overrides": {
        "jsonwebtoken@7.1.6": "npm:@els-js/jsonwebtoken@>=7.1.6-tuxcare.1"
      }
      ```

      </template>

      <template #JSON_Web_Token_8.5.1>

      ```text
      "dependencies": {
        "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=8.5.1-tuxcare.1"
      },
      "overrides": {
        "jsonwebtoken@8.5.1": "npm:@els-js/jsonwebtoken@>=8.5.1-tuxcare.1"
      }
      ```

      </template>

     </TableTabs>

   * **Option 2: TuxCare Patcher (Automated)**

     Install the Patcher globally and run it. The TuxCare Patcher automatically detects the JSON Web Token version in your `package.json` and updates your `dependencies` and `overrides` to use the corresponding TuxCare `@els-js/*` packages.

     ```text
     npm install -g @els-js/tuxcare-patcher --userconfig ./.npmrc
     tuxcare-patch-js
     ```

     The patcher will update your `package.json`, for example, from:

     ```text
     "dependencies": {
       "jsonwebtoken": "^8.5.1"
     }
     ```

     to:

     ```text
     "dependencies": {
       "jsonwebtoken": "npm:@els-js/jsonwebtoken@>=8.5.1-tuxcare.1"
     },
     "overrides": {
       "jsonwebtoken@8.5.1": "npm:@els-js/jsonwebtoken@>=8.5.1-tuxcare.1"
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

   After reviewing the dependencies, run your application to ensure everything works correctly. The `npm` tool identifies and resolves dependencies from the TuxCare ELS for JSON Web Token repository.

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?q=jsonwebtoken) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?q=jsonwebtoken) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?package=jsonwebtoken&ecosystem=javascript) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/jsonwebtoken/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#JavaScript) — Reinstall an npm package at a newer TuxCare release
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — Software Bill of Materials, exploitability status and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>
