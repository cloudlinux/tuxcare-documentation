<!-- markdownlint-disable MD029 MD024 MD036 -->

# Switch from Another Provider

If your JavaScript project installs patched packages from another security provider — Chainguard Libraries, for example — you can move it to SecureChain without changing the versions your application runs. Each dependency keeps its version and moves to the TuxCare build of that version.

:::tip Documentation
This page covers only what is specific to switching providers. Registry setup, the full command reference and common errors are in the [TuxCare Pulse user guide](https://sc.tuxcare.cloud/guide).
:::

<ELSPrerequisites>

* `tuxcarectl` 0.1.94 or later — see [Install the CLI](https://sc.tuxcare.cloud/guide/install)
* A TuxCare Pulse workspace and a portal token
* A working branch, so the change can be reviewed before it reaches your main branch

</ELSPrerequisites>

<ELSSteps>

1. **Record the starting point**

   Scan the project while it is still on the other provider. Your workspace keeps both scans, so you can see afterwards which findings the move closed.

   ```bash
   tuxcarectl auth login
   tuxcarectl sca
   tuxcarectl status
   ```

   `tuxcarectl status` lists the packages in your project that have a TuxCare build. Check it before you change anything.

2. **Find the other provider's settings**

   ```bash
   git grep -nE 'libraries\.cgr\.dev|cgr\.[0-9]'
   ```

   Search `bunfig.toml` and `~/.netrc` separately. Neither is covered by a search of the repository alone.

3. **Return the pinned versions to their base version**

   Patched packages are pinned to an exact version with a `-cgr.N` suffix. Remove the suffix, so that `4.17.21-cgr.1` becomes `4.17.21`.

   Do the same in the entries that pin a transitive package: `overrides` for npm and Bun, `pnpm.overrides` for pnpm, `resolutions` for Yarn. The TuxCare registry does not carry these versions, so a pin left in place stops the install.

4. **Point the project at the TuxCare registry**

   **Option 1: Direct access**

   ```bash
   tuxcarectl init --replace-source
   tuxcarectl registry login
   ```

   `--replace-source` is required. `tuxcarectl init` keeps a registry that is not a public default, because it treats it as your own choice. Then remove the other provider's credential lines from `.npmrc`, `bunfig.toml` and `~/.netrc`.

   **Option 2: Artifactory or Nexus**

   Replace the other provider's remote with `https://artifacts.tuxcare.com/npm/` and place it above the public proxy in the group. Your client files do not change.

   ```bash
   tuxcarectl registry check
   ```

   Repeat until it exits 0. Exit 0 means the mirror served the TuxCare build to every package manager.

5. **Rebuild the lockfile**

   A lockfile records a checksum and a download URL for every package, so changing the registry does not move packages that are already resolved.

   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

   Compare the package list before and after with `tuxcarectl sbom`. No version may move.

6. **Move to the TuxCare builds**

   ```bash
   tuxcarectl harden --dry-run
   tuxcarectl harden
   ```

   Each package keeps its version and moves to the build of that version, whose version ends in `-tuxcare.N`. `harden` verifies the result after the install. If that check fails, it puts your files back and exits with code 6.

   Where a package's only build is a later patch release, add `--allow-minor-upgrades`. It moves `1.3.1` to `1.3.2-tuxcare.1`, never to `1.4.0`.

7. **Update your CI pipeline**

   Remove the other provider's steps and secrets, then:

   * Store the portal token in a masked variable named `TUXCARE_PORTAL_TOKEN`
   * Run `tuxcarectl registry env --job-dir <dir>` before the install step
   * Run `tuxcarectl check` after it

8. **Verify the result**

   ```bash
   tuxcarectl check --explain
   tuxcarectl sca
   ```

   `tuxcarectl check --explain` exits 0 and prints the evidence for each package. The search from step 2 prints nothing. The second scan shows the findings that the move closed.

   On a migration branch, `tuxcarectl compare --base <branch>` must add no findings that the base branch does not have.

</ELSSteps>

:::tip Changed your mind?
`tuxcarectl unharden` puts back every line that `init`, `harden` and `update` changed.
:::

## What's Next?

<WhatsNext hide-title>

* ![](/images/book.webp) [CLI reference](https://sc.tuxcare.cloud/guide/reference) — Every tuxcarectl command and option
* ![](/images/box.webp) [Connect the registry](https://sc.tuxcare.cloud/guide/registry) — Direct access, and Artifactory or Nexus mirrors
* ![](/images/wrench.webp) [Troubleshooting](https://sc.tuxcare.cloud/guide/help) — Common CLI and portal errors

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/book-alt.webp) [SecureChain](/securechain/) — Signed, continuously patched open-source packages
* ![](/images/box.webp) [TuxCare Pulse and the tuxcarectl CLI](/securechain/cli/) — The portal and CLI for SecureChain

</RelatedPages>
