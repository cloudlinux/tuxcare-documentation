# Managing the ELS Repository

This page provides instructions for upgrading to newer TuxCare package versions, accessing source code for libraries patched under Endless Lifecycle Support (ELS), managing the TuxCare NuGet source for .NET projects, consuming ELS repositories through your own repository manager, and switching to ELS from another security-patch provider.

## How to Upgrade to a Newer Version

<TableTabs label="Choose the Ecosystem: " :labels="{ java: 'Java', dotnet: '.NET' }">

<template #java>

If you have already installed a package with a `tuxcare.1` suffix and want to upgrade to a newer release (for example, `tuxcare.3`), update the version string in your Maven or Gradle build file with the version listed in your TuxCare Nexus account.

</template>

<template #PHP>

If you have already installed a TuxCare-patched package and want to upgrade to a newer release, update the version string in your `composer.json` file or run the `composer require` command with the new version.

<ELSSteps>

1. Update the required version

   Replace `VENDOR/PACKAGE` with the package name and `VERSION-pN+tuxcare` with the version listed in your TuxCare Nexus account:

   ```text
   composer require VENDOR/PACKAGE:VERSION-pN+tuxcare
   ```

2. Apply the changes

   Run `composer update` to resolve dependencies and install the new release:

   ```text
   composer update
   ```

</ELSSteps>

**Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.**

</template>

<template #Python>

To upgrade to a newer TuxCare release (for example, from `version.post1+tuxcare` to `version.post2+tuxcare`), use the same installation method you used during setup and specify the newer package version listed in your TuxCare Nexus account.

</template>

<template #JavaScript>

To upgrade to a newer TuxCare release (for example, from `tuxcare.1` to `tuxcare.3`), remove `node_modules`, clear the npm cache to avoid conflicts, and then run the installation command:

```text
rm -rf node_modules package-lock.json && npm cache clean --force
npm install
```

</template>

<template #dotnet>

TuxCare releases a patched package under the next patch number of the upstream version, with a `-tuxcare.N` suffix. NuGet sorts this version above the upstream original, so your project picks up the fix automatically, but below a future upstream release of the same number. Each subsequent TuxCare patch of the same version only increases `N`.

Out-of-band (OOB) libraries, such as System.Text.Json, ship on their own version line. Their suffix also carries the .NET framework patch number they belong to — `37` in the example below.

| Package type | Example | Upstream original | TuxCare releases | Reserved for upstream |
| :----------- | :------ | :---------------- | :--------------- | :-------------------- |
| Third-party packages | Newtonsoft.Json | `10.0.1` | `10.0.2-tuxcare.1`, `10.0.2-tuxcare.2` | `10.0.2` |
| .NET runtime and SDK | Microsoft.NETCore.App.Runtime.win-x64 | `6.0.36` | `6.0.37-tuxcare.1`, `6.0.37-tuxcare.2` | `6.0.37` |
| Out-of-band libraries | System.Text.Json | `6.0.5` | `6.0.6-tuxcare.37.1`, `6.0.6-tuxcare.37.2` | `6.0.6` |

**Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.**

To upgrade to a newer TuxCare release, update the package in your project:

```text
dotnet add package <PACKAGE_NAME> --version <NEW_VERSION>
```

Then rebuild the project to verify the upgrade:

```text
dotnet build
```

</template>

</TableTabs>

## Source Code

<TableTabs label="Choose the Ecosystem: " group="els-repository-sources" :labels="{ javaSources: 'Java', dotnetSources: '.NET' }">

<template #javaSources>

Source code is available for TuxCare-patched **Java** libraries. Source JARs follow the standard Maven naming convention with a `-sources` classifier, and TuxCare publishes them to the [Nexus repository](https://nexus.repo.tuxcare.com/#browse/browse:els_java).

For example: [https://nexus.repo.tuxcare.com/repository/els_java/commons-lang/commons-lang/2.6-tuxcare.1/commons-lang-2.6-tuxcare.1-sources.jar](https://nexus.repo.tuxcare.com/repository/els_java/commons-lang/commons-lang/2.6-tuxcare.1/commons-lang-2.6-tuxcare.1-sources.jar).

:::tip
If a source JAR is not available for a specific package, request it through the [TuxCare Support Portal](https://tuxcare.com/support-portal/).
:::

</template>

<template #dotnetSources>

You configure the TuxCare NuGet source per project in `nuget.config`. Use the `dotnet` CLI or edit `nuget.config` directly to manage it. Replace `<els_dotnet_customerN>` with your customer repository name.

* **Add the TuxCare source**

  ```text
  dotnet nuget add source "https://nexus.repo.tuxcare.com/repository/<els_dotnet_customerN>/index.json" \
    --name TuxCare \
    --username USERNAME \
    --password PASSWORD
  ```

* **List configured sources**

  ```text
  dotnet nuget list source
  ```

  Example output:

  ```text
  Registered Sources:
    1.  TuxCare [Enabled]
        https://nexus.repo.tuxcare.com/repository/<els_dotnet_customerN>/index.json
    2.  nuget [Enabled]
        https://api.nuget.org/v3/index.json
  ```

* **Update source credentials**

  ```text
  dotnet nuget remove source TuxCare
  dotnet nuget add source "https://nexus.repo.tuxcare.com/repository/<els_dotnet_customerN>/index.json" `
    --name TuxCare `
    --username <NEW_USERNAME> `
    --password <NEW_PASSWORD>
  ```

* **Remove the source**

  ```text
  dotnet nuget remove source TuxCare
  ```

* **Route specific packages to TuxCare (Package Source Mapping)**

  If you use a `nuget.config` file, you can add package source mapping to route specific packages to the TuxCare feed. This ensures certain packages are always fetched from TuxCare while others come from NuGet.org.

  Add a `<packageSourceMapping>` section inside `<configuration>` in your `nuget.config`. For example, to route Newtonsoft.Json to TuxCare:

  <CodeTabs :tabs="[
    { title: 'Snippet to Add', content: mappingSnippet },
    { title: 'Full nuget.config', content: mappingFullConfig }
  ]" />

</template>

</TableTabs>

## Consuming ELS Through Your Own Repository Manager

You can proxy TuxCare repositories through your own repository manager. This is optional and intended for organizations that already run one — otherwise ELS connects directly, as described in the setup steps on each library's page.

The steps below cover Java and JavaScript. The same approach applies to any ELS ecosystem — only the repository format, remote URL, and authentication differ.

<TableTabs label="Choose the Ecosystem: " group="els-repository-proxy" :labels="{ javaProxy: 'Java', javascriptProxy: 'JavaScript' }">

<template #javaProxy>

Instead of pointing Maven or Gradle directly at `https://nexus.repo.tuxcare.com/repository/els_java/`, you can proxy the TuxCare Java repository through your own repository manager.

<ELSSteps>

1. **Create the proxy repository**

   In your repository manager, create a **Maven**-format repository that proxies an external URL. Depending on the product, repository managers call this type a *proxy* or *remote* repository.

2. **Point it at the TuxCare repository**

   Set the remote URL to `https://nexus.repo.tuxcare.com/repository/els_java/` and supply your ELS credentials via HTTP Basic authentication (your TuxCare Nexus username and password).

3. **Repoint your build tools**

   Configure Maven or Gradle to resolve against your own repository manager instead of `nexus.repo.tuxcare.com`. Your repository manager fetches artifacts from TuxCare and caches them on demand the first time a build requests them.

</ELSSteps>

:::tip
A proxy only caches and serves the artifacts that builds have actually requested through it, so browsing your proxy will not show the full TuxCare catalog. This is expected behavior, not a permissions problem.

To see the full list of available artifacts and versions, sign in to the TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_java) with your ELS credentials and browse the `els_java` repository directly. For automation or scripted checks, you can query the Nexus REST API `components` or `search` endpoints instead (for example, `/service/rest/v1/components?repository=els_java`), which return the full catalog regardless of what your proxy has cached, paginated via a `continuationToken`.
:::

</template>

<template #javascriptProxy>

Instead of pointing npm directly at `https://nexus.repo.tuxcare.com/repository/els_js/`, you can proxy the TuxCare JavaScript repository through your own repository manager, such as JFrog Artifactory or Sonatype Nexus Repository.

<ELSSteps>

1. **Create the proxy repository**

   In your repository manager, create an **npm**-format repository that proxies an external URL. Depending on the product, repository managers call this type a *proxy* or *remote* repository.

2. **Point it at the TuxCare repository**

   Set the remote URL to `https://nexus.repo.tuxcare.com/repository/els_js/` and supply your ELS credentials via HTTP Basic authentication (your TuxCare Nexus username and password).

   If you only have the registry token used in the `.npmrc` file, it is the Base64-encoded `username:password` pair. Decode it to get both values.

3. **Route the `@els-js` scope to your proxy**

   In the `.npmrc` file of your project, replace the TuxCare registry lines with the URL of your proxy repository. Keep your usual registry for all other packages:

   ```text
   registry=<your default npm registry>
   @els-js:registry=<URL of your proxy repository>
   ```

   The URL depends on the product:

   * JFrog Artifactory: `https://<host>/artifactory/api/npm/<repository>/`
   * Sonatype Nexus Repository: `https://<host>/repository/<repository>/`

   Authenticate to your repository manager the way you already do for npm. The TuxCare token is no longer needed in the project.

4. **Update the dependencies and reinstall**

   Update `package.json` as described on the page of the library you use. Then remove `node_modules` and `package-lock.json`, so that the new lockfile points to your proxy instead of `nexus.repo.tuxcare.com`:

   ```text
   rm -rf node_modules package-lock.json && npm cache clean --force
   npm install
   ```

</ELSSteps>

:::warning
Keep the TuxCare proxy separate from your npmjs proxy. The `els_js` repository also contains TuxCare builds under their original names, such as `lodash`. If you combine both proxies into one group or virtual repository, a project can receive a TuxCare build it did not ask for. If you have to combine them, limit the TuxCare proxy to the `@els-js` scope.
:::

:::tip
A proxy only caches and serves the packages that builds have actually requested through it, so browsing your proxy will not show the full TuxCare catalog. To see all available packages and versions, sign in to the TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_js) with your ELS credentials.
:::

</template>

</TableTabs>

## Switching from Another Provider

If your project installs patched packages from another security-patch provider, such as HeroDevs, Chainguard or Seal Security, remove that provider's entries before you install the TuxCare packages. The tables below list what to remove in each ecosystem, and what replaces it. Then follow the installation steps on the page of the library you use.

:::warning
Remove every entry. An override, a registry line or a lockfile left behind can keep installing the other provider's build under the package's usual name, so check the result after you install.
:::

<TableTabs label="Choose the Ecosystem: " group="els-repository-switch" :labels="{ javascriptSwitch: 'JavaScript', javaSwitch: 'Java', pythonSwitch: 'Python' }">

<template #javascriptSwitch>

| Where the other provider appears | What replaces it |
| :-- | :-- |
| A scoped registry line and a token in `.npmrc`, such as `@provider:registry=…` and `//registry.provider.example/:_authToken=…` | The `@els-js` registry and `_auth` lines from the library's page |
| The provider's registry set as the default one in `.npmrc`, such as `registry=https://registry.provider.example/`, and its credentials | `registry=https://registry.npmjs.org/`, together with the `@els-js` registry and `_auth` lines from the library's page |
| A version that only the provider publishes, such as `"package": "1.2.3-sp1"` | The `"npm:@els-js/package@>=version-tuxcare.1"` alias from the library's page |
| An alias in `dependencies` or `devDependencies`: `"package": "npm:@provider/package@version"` | The `"npm:@els-js/package@>=version-tuxcare.1"` alias from the library's page |
| Matching entries in `overrides`. Some providers write them as an object, `{ ".": "npm:…" }` | The ELS override, which is a plain string |
| An extra package and a `postinstall` script that the provider's builds need | Nothing — ELS packages need no extra package and no install hook |
| `package-lock.json`, which records the registry URL and the integrity hash of every package | A lockfile rebuilt against the TuxCare registry |

Rebuild the lockfile and install:

```text
rm -rf node_modules package-lock.json && npm cache clean --force
npm install
```

Then check that nothing still comes from the other provider. Replace `registry.provider.example` with the host of its registry:

```text
npm ls <package>
grep "registry.provider.example" package-lock.json
```

`npm ls` must show the `@els-js` package, and `grep` must print nothing.

Commit the new `package-lock.json` together with `package.json` and `.npmrc`.

</template>

<template #javaSwitch>

| Where the other provider appears | What replaces it |
| :-- | :-- |
| A `repository` or `pluginRepository` entry for the provider in `pom.xml`, `settings.xml` or `build.gradle` | The TuxCare `els_java` repository from the library's page |
| The provider's credentials in a `server` block of `settings.xml`, or in `gradle.properties` | The TuxCare credentials, in the same place |
| The provider's versions on dependencies or on the parent POM | The TuxCare version of the same upstream release, exactly as the library's page shows it: `version-tuxcare.N` or `version.tuxcare.N` |
| A changed group ID, where the provider publishes under its own | The upstream group ID |
| A build plugin that the provider requires | Nothing — ELS artifacts are ordinary Maven artifacts |

Then resolve again with the cached copies refreshed — `mvn -U clean install` for Maven, `gradle --refresh-dependencies` for Gradle — and delete the provider's artifacts from your local repository or build cache.

</template>

<template #pythonSwitch>

| Where the other provider appears | What replaces it |
| :-- | :-- |
| An `index-url` or `extra-index-url` for the provider in `pip.conf`, `pip.ini`, `requirements.txt` or `pyproject.toml`, often with the token inside the URL | The TuxCare `els_python` index from the library's page |
| Pins to versions only that provider publishes, in `requirements.txt`, a constraints file or `pyproject.toml` | The TuxCare version of the same upstream release, `version.postN+tuxcare` |
| A lockfile that records the provider's index and its hashes, such as `poetry.lock`, `uv.lock` or a compiled `requirements.txt` | The same file, regenerated against the TuxCare index |

Then reinstall into a clean virtual environment, so that no package from the other provider's index survives the switch.

</template>

</TableTabs>

:::tip
If the other provider also patches packages in ecosystems that ELS does not cover, contact [sales@tuxcare.com](mailto:sales@tuxcare.com). With a SecureChain subscription, first remove the other provider's entries and put back the upstream package names and versions, then run `tuxcarectl harden` — see [TuxCare Pulse and the tuxcarectl CLI](/securechain/cli/).
:::

## Related Pages

<RelatedPages>

* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [Tracking Security Updates](/els-for-libraries/tracking-security-updates/) — Email and RSS notifications for new fixes
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

<script setup>

const mappingSnippet =
`<packageSourceMapping>
  <!-- Allow nuget.org to serve any package -->
  <packageSource key="nuget">
    <package pattern="*" />
  </packageSource>

  <!-- Route specific packages to TuxCare feed -->
  <packageSource key="TuxCare">
    <package pattern="Newtonsoft.*" />
  </packageSource>
</packageSourceMapping>`

const mappingFullConfig =
`<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <!-- To inherit the global NuGet package sources remove the <clear/> line below -->
    <clear />
    <add key="TuxCare" value="https://nexus.repo.tuxcare.com/repository/<els_dotnet_customerN>/index.json" />
    <add key="nuget" value="https://api.nuget.org/v3/index.json" />
  </packageSources>

  <packageSourceCredentials>
      <TuxCare>
          <add key="Username" value="username" />
          <add key="Password" value="passwordHash" />
      </TuxCare>
  </packageSourceCredentials>

  <packageSourceMapping>
    <!-- Allow nuget.org to serve any package -->
    <packageSource key="nuget">
      <package pattern="*" />
    </packageSource>

    <!-- Route specific packages to TuxCare feed -->
    <packageSource key="TuxCare">
      <package pattern="Newtonsoft.*" />
    </packageSource>
  </packageSourceMapping>
</configuration>`
</script>