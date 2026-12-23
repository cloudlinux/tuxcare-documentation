# ePortal Patchset Management

**ePortal downloads patchsets from the TuxCare patch source and serves them to your servers through feeds.** You choose which patchsets each feed serves, and when. This page covers:

* [PatchSet deployment](#patchset-deployment): Patch Source, the Kernel patchsets list, deployment statuses, and the Manage dialog
* [Userland PatchSet Deployment](#userland-patchset-deployment): the Userland patchsets list and `kc.eportal libcare`
* [QEMU PatchSet Deployment](#qemu-patchset-deployment): QEMU patchsets, deprecated
* [Feed Management](#feed-management): feeds, their automatic updates and Deploy After
* [Agents that delay updates](#agents-that-delay-updates): `UPDATE_DELAY` on the agent
* [Rolling back patches](#rolling-back-patches): undoing a patchset on a feed and on the hosts that loaded it

## PatchSet deployment

**Configure › System › Patch Source connects ePortal to the TuxCare patch source, from which it downloads the latest patchsets.** To get your ePortal access credentials, contact [sales@tuxcare.com](mailto:sales@tuxcare.com).

![Patch Source Settings page with the URL and Login fields, the Reset credentials button, and the distro checkboxes with almalinux9, rhel9 and ubuntu24.04 ticked](/images/eportal-patch-source.webp)

* **URL, Login and Password:** the patch source is `https://downloads.kernelcare.com/patch-download/` unless you use a mirror. Save checks them with the patch source first, and keeps them only if it answers.
* **Reset credentials:** once saved, the URL and login are read-only. To change them, click **Reset credentials**, which clears them and stops the downloads.
* **Download patches only for selected distros:** ePortal downloads kernel patchsets only for the ticked distros, which saves disk space and bandwidth. With none ticked, it downloads them for every distro. Userland patchsets are not filtered.

Agents load only patches that TuxCare signed, whatever Patch Source ePortal uses. See [How KernelCare verifies patches](/live-patching-services/#how-kernelcare-verifies-patches).

**Operate › Kernel patchsets lists the patchsets and where each one stands on every feed.** At the global URL with business units on, an administrator gets a **Business unit** picker that chooses whose feeds the page shows.

![Available KernelCare PatchSets list for the Corporate IT unit, filtered to Used: five patchsets with their server counts, each Enabled or Disabled on the main, staging and test feeds, with a Manage button on each row](/images/eportal-kernel-patchsets.webp)

* **Usage**: amount of servers using particular patchset on any feed. You can click on the number to see a list of servers using the patchset. You can filter the patchset list to show only patchsets that are in use by using the Usage column filter.

* **Patchsets**: name of the patchset. Click on a name will show patchset changelog.

* **Distribution**: shows the Linux distributions that this patchset supports. This column helps you identify which patchsets are relevant for your environment. You can use the [distribution filter](#filtering-patchsets) to view only patchsets for specific distributions.

* **Feed name**: cells show patchset deployment and server usage status on particular feed. Numbers are also clickable to filter server list. Next to the feed's name, the header shows an auto feed's Deploy After, such as `+24h`. It also counts the feed's servers that run this page's patches.

* **Manage**: opens dialog to enable/disable the patchset.

### Patchset deployment statuses

The patchset list shows a status for each patchset in each feed column. The **?** next to the page title explains each one.

* **Enabled**: The patchset is enabled and available for servers to use.
* **Disabled**: The patchset has been disabled by the administrator. It remains in the feed but is not available to servers.
* **Blocked**: The patchset is blocked on the patchserver, indicating it should not be used (e.g., due to known issues). Blocked patchsets are automatically disabled in ePortal and cannot be managed through the UI.
* **Undeployed**: The patchset has been downloaded but is not yet deployed to the feed.
* **Not downloaded**: The patchset has not been downloaded to ePortal yet.
* **Not available**: The patchset is unavailable for the feed (disabled on the patchserver but not blocked).
* **Enabled (!)**: Warning status - the patchset is enabled in ePortal but has been disabled or is no longer available on the patchserver. This indicates a conflict between the local ePortal configuration and the patchserver state. Possible causes include:
  * The patchset was disabled on the patchserver after it was enabled in ePortal (e.g., due to discovered issues, deprecation, or replacement)
  * The patchset may have been removed from the patchserver for a specific feed or channel

  When you see this status, you should review the patchset and consider disabling it in ePortal or updating to a newer patchset if available. Servers using this patchset may encounter issues.
* **Enabled later**: the feed's Deploy After still holds the patchset back. An auto-update enables it once the wait is over. To see when, point at the cell or tab to it.

### Filtering patchsets

You can filter the patchset list:

* **Usage filter**: Filter to show only patchsets that are currently in use by servers (i.e., have at least one server actively using them). This helps you focus on active patchsets or identify which ones can be safely removed. See the [Usage column](#patchset-deployment) description above for more details.

* **Distribution filter**: Filter patchsets based on Linux distribution. This allows you to view only patchsets relevant to specific distributions (e.g., Ubuntu, Debian, RHEL-based), making it easier to manage patchsets for your environment. The filter works with the [Distribution column](#patchset-deployment) to help you find relevant patchsets.

* **Show unavailable patchsets**: By default, patchsets that became unavailable (disabled on the patchserver) are hidden from the patchset list. Enable this toggle to display all patchsets, including those that are unavailable. This can be useful for troubleshooting or viewing the complete list of patchsets.

### Manage patchset page

**The Manage button opens a dialog that sets what happens to the patchset on each feed of the unit.** Each feed row has an action, and **Here now** shows where the patchset stands on that feed.

![Manage dialog for patchset K20261215_0012 in the Corporate IT unit: What's in it reads 37 CVEs fixed, the main and staging feeds are set to Do nothing and the test feed to Enable, each feed Not downloaded, with Apply, Disable All Feeds and Enable All Feeds buttons](/images/eportal-manage.webp)

* **Enable all up to this patchset**: enables this patchset and every older one, except those disabled on the feed, and downloads any it lacks. Newer patchsets stay as they are. A patchset deployed from an archive doesn't offer it.
* **Enable**: enables this patchset alone, and downloads it if needed.
* **Disable**: disables this patchset alone and holds it disabled, so automatic updates and **Enable all up to** skip it. The feed stops serving it. A server that already loaded it keeps it until it is unloaded.
* **Undeploy down to this patchset**: removes this patchset and every newer one from the feed, disabled or not. An automatic update can deploy them again.
* **Disable down to this patchset**: new in 4.0. Disables every patchset the feed serves from this one up, and holds them disabled, so automatic updates skip them. The feed stops serving them. A server that already loaded them keeps them until they are unloaded. A newer patchset the feed doesn't serve yet can still arrive with an automatic update.

To roll back a feed and the servers that already loaded its patchsets, see [Roll back a feed](#roll-back-a-feed).

**The "up to" and "down to" actions follow the feed's patchset list by name and stop at the patchset you manage.** **Enable all up to** never enables a newer patchset, and the "down to" actions never touch an older one. An enable takes effect at once, whatever the feed's Deploy After. The **?** next to **Actions** explains each action in the dialog.

**Disable All Feeds** and **Enable All Feeds** apply **Disable** or **Enable** to every feed in the dialog. A feed whose channel doesn't offer the patchset is skipped, and the confirmation says so.

**Before anything changes, ePortal shows what the actions do and which servers they reach.** Click **Apply**, and the **Confirm deployment** dialog opens. For each feed it lists the patchsets that change state, the number of servers affected and their host names.

![Confirm deployment dialog for K20261215_0012: 125 servers affected on 1 feed, the test feed's Enable takes the patchset from Not downloaded to Enabled, and the first five of the affected servers are listed](/images/eportal-manage-confirm.webp)

* **To run the actions,** click the confirmation's own button. It repeats the name of the button you clicked, such as **Apply**, and is red when an action disables or removes patchsets.
* **If the servers change before you confirm,** for example a server registers on the feed, ePortal applies nothing and says how many servers the actions now affect. Open the dialog again to review the new list.
* **If the patch source can't be read,** the dialog warns you and works from the patchsets ePortal already has. A deploy you confirm then applies from that local store.

For what each state means, see [Patchset deployment statuses](#patchset-deployment-statuses).

To roll the main feed back from the CLI, run `unroll`. It does a **Disable down to this patchset** on the main feed of the default unit:

```text
# kc.eportal --unroll 16012017_1
```

Or use the stream-specific commands:

```text
# kc.eportal kcare unroll 16012017_1
# kc.eportal libcare unroll U20210129_02
```

To also delete the named patchset, add `--delete`. The newer patchsets stay disabled:

```text
# kc.eportal kcare unroll 16012017_1 --delete
# kc.eportal libcare unroll U20210129_02 --delete
```

### Automatic updates

To update a feed automatically, tick **Auto Update** on its form under Configure › Fleet › Feeds. The **default feed**, `main`, takes it too. A cron job, as the next section shows, is another way. For when the update runs and what Deploy After counts from, see [How the automatic update runs](#how-the-automatic-update-runs).

### Automatic updates on default feed

It is possible to configure automatic updates on the **default feed** by creating a cron job. The following commands can be used to receive these updates.

The command below determines if the latest patchsets are available and installs them to the **default feed**:

```text
# kc.eportal --get-latest
```

### Script to deploy release from a file

If you have no opportunity to connect your ePortal server to the KernelCare patch server to download patchsets directly from it, you can do it manually.

If you have a location with already downloaded patchsets, and would like to identify the latest patchset file to be moved, you can compare the lists of archives you have with the content of the `/usr/share/kcare-eportal/arch/` folder.

After that, upload the selected patchsets to your ePortal server and run the `kc.eportal --deploy` command for each of them.

#### Example

Lets find out the difference between a test and a production ePortal instances:

```text
$ comm -23 \
    <(ssh eportal-test "ls /usr/share/kcare-eportal/arch/K*.tar.bz2" | sort -h) \
    <(ssh eportal-prod "ls /usr/share/kcare-eportal/arch/K*.tar.bz2" | sort -h) | tee patchsets.diff
```

Upload patchsets to the production:

```text
$ cat patchsets.diff | xargs -Phav {} rsync -iv eportal-test:{} /tmp/
$ rsync -Phav /tmp/K*.tar.bz2 eportal-prod:/tmp/
```

Run the deployment tool with patchset file name as a parameter:

```text
$ ssh eportal-prod 'ls /tmp/K*.tar.bz2 | sort -h | xargs -n1 kc.eportal kcare deploy'
2021-12-02 01:25:06,555 - eportal.patches - INFO - K04082020_1 was enabled in main
...
```

:::danger Note
Do the procedure above *separately* for every other type of patchset, such as Userland. Use corresponding file prefixes and commands like `kc.eportal libcare deploy`.
:::

### Clean obsolete releases

The list of provided patchsets is reduced once in a month (old patchsets that have newer versions are removed), but resources are not deleted from ePortal machine. The control of resource deletion is in charge of the ePortal administrator. To free disk space on ePortal old release resources could be removed.

To check what releases will be removed:

```text
# DRY_RUN=1 kc.eportal --clean-releases
```

To remove obsolete releases:

```text
# kc.eportal --clean-releases
```

## Userland PatchSet Deployment

**Operate › Userland patchsets lists the Userland patchsets, which patch shared libraries such as glibc and OpenSSL in running processes.** They come from the same Patch Source, so they need no setup of their own. The page has the same columns, filters and **Manage** button as [Kernel patchsets](#patchset-deployment).

![Operate menu open with Userland patchsets selected, above the Available Userland PatchSets list with its main, staging and test feeds](/images/eportal-userland-patchsets.webp)

### Disable arbitrary patchset

To disable a patchset, run the following command:

```
kc.eportal kcare unroll K20210129_02
```

If you want to remove patchsets instead of disabling them, you can use the
`--delete` option:

```
kc.eportal kcare unroll K20210129_02 --delete
```

### CLI to install the latest patchsets

To update the default feed, run the following command:

```text
# kc.eportal libcare update
```

To update the `test` feed, run the following command:

```text
# kc.eportal libcare update --feed test
```

To update all auto-feeds, run the following command:

```text
# kc.eportal libcare auto-update
```

### CLI to deploy patchset from archive

```text
~$ kc.eportal libcare deploy --help
usage: kc.eportal libcare deploy [-h] [--feed FEED] [--disabled] archive

positional arguments:
  archive      path to archive

optional arguments:
  -h, --help   show this help message and exit
  --feed FEED  feed to deploy archive to
  --disabled   do not enable patchset after deploy
```

For example:

```text
# kc.eportal libcare deploy --feed test /tmp/U20210129_02.tar.bz2
```

This command will deploy and enable the `U20210129_02` patchset in to the `test` feed.

## QEMU PatchSet Deployment

:::danger Note
QemuCare is deprecated. No new patchsets have been released since January 2025. KernelCare 3.4 (February 2026) and later don't apply QEMU patches. ePortal 3.3-3 and later no longer offer QemuCare for new keys, but still manage QEMU patchsets, as below.
:::

**ePortal 4.0 has no menu item for QEMU patchsets.** Their page is still at `https://<eportal>/admin/feeds/?stream=qemu`. They use the same Patch Source credentials, and need no setup of their own.

### Command to install the latest patchsets

To update the default feed, run the following command:

```text
# kc.eportal qemu update
```

To update the `test` feed, run the following command:

```text
# kc.eportal qemu update --feed test
```

To update all auto-feeds, run the following command:

```text
# kc.eportal qemu auto-update
```

### Command to deploy patchset from archive

```text
~$ kc.eportal qemu deploy --help
usage: kc.eportal qemu deploy [-h] [--feed FEED] [--disabled] archive

positional arguments:
  archive      path to archive

optional arguments:
  -h, --help   show this help message and exit
  --feed FEED  feed to deploy archive to
  --disabled   do not enable patchset after deploy
```

For example:

```text
# kc.eportal qemu deploy --feed test /tmp/U20210818_01-qemu.tar.bz2
```

This command will deploy and enable the `U20210818_01-qemu` patchset in to the `test` feed.

## Feed Management

**A feed is a set of deployed patchsets that the servers of its keys get, so different groups of servers can get different patches.** For example, a `test` feed gets new patchsets first, and the `main` feed gets them a day later, after you check them.

To manage feeds, open Configure › Fleet › Feeds:

![Configure menu open over the Feeds list, with its Fleet, Access and System groups and Feeds highlighted under Fleet](/images/eportal-configure-menu.webp)

![Feeds list with each feed's name, Auto Update, Deploy After in hours, channel and business unit, under the Delete All, Create Feed, Export CSV and Show Filters buttons](/images/eportal-feeds.webp)

To add a feed, click **Create Feed**. To change one, click its name or the pencil icon.

![Create Feed form with the Feed Name field, the Auto Update box, Deploy After (hours) set to 0, and Channel set to Stable](/images/eportal-feed-form.webp)

* **Feed Name:** the name keys refer to.
* **Auto Update:** the automatic update deploys and enables the newest patchsets the feed's channel offers. Off, you deploy what the patchset list offers yourself. Either way, patch source blocks and fixup-only patchsets arrive on their own.
* **Deploy After (hours):** how long the automatic update waits before it deploys a new patchset to the feed. 0 deploys at once. Only Auto Update uses it: a deploy you start yourself never waits.
* **Channel:** which patchsets the feed can get.
  * **Stable** (default): released patchsets only.
  * **Testing** and **Unstable**: also the patchsets still in testing, so they get patchsets before Stable does. Today both offer the same list.

**Saving a change that alters what the feed's servers get asks you to confirm first.** That covers a new channel, turning Auto Update on, and a shorter Deploy After that releases patchsets the feed held back. The confirmation lists the servers on the feed.

### How the automatic update runs

**Every `AUTO_UPDATE_PERIOD` seconds, 600 by default, ePortal fetches the patchset lists of each channel from the patch source, then updates the feeds with Auto Update on.** Fetching a list downloads no archive: a feed downloads the patchsets it deploys. `0` turns automatic updates off. A change applies after ePortal restarts.

**Deploy After counts from when the feed's channel got the patchset, not from when ePortal downloaded it.** ePortal reads that date from the patch source. If the patch source doesn't give one, ePortal uses the time it downloaded the archive. So on a new ePortal or a new feed, the first update deploys the patchsets the channel got more than Deploy After hours ago, and only newer ones wait.

For how agents check ePortal for new patches, see [client configuration](/eportal/#kernelcare-enterprise-client-config-file).

### Keys and feeds

**Each key names the feed its servers get patches from,** set on the key's form, see [Managing Keys](/eportal/#managing-keys). A new key uses the `main` feed unless you pick another.

**Deleting a feed moves its keys to the `main` feed.** The confirmation lists the servers that move with them, and the delete is bound to them: if they change before you confirm, ePortal refuses it. The `main` feed can't be deleted.

### CLI to manage feeds

```text
~$ kc.eportal feed --help
usage: kc.eportal feed [-h] [-a] [-c] [-d] [--auto] [--no-auto] [--deploy-after hours]
                       [--channel {default,test,unstable}]
                       [feed]

list available feeds by default

positional arguments:
  feed                  feed name

options:
  -h, --help            show this help message and exit
  -a                    action: add new feed
  -c                    action: change feed
  -d                    action: delete feed (its keys move to the main feed)
  --auto                update feed automatically
  --no-auto             don't update feed automatically
  --deploy-after hours  deploy after specified hours
  --channel {default,test,unstable}
                        patchset channel to use for this feed
```

List feeds:

```text
$ kc.eportal feed
```

Add auto updated feed:

```text
# kc.eportal feed -a test --auto
```

Change feed into delayed feed:

```text
# kc.eportal feed -c test --deploy-after 12
```

## Agents that delay updates

**An agent with `UPDATE_DELAY` set gets the newest patch level that has been enabled in its feed for at least that long.** For example, with `UPDATE_DELAY=7d` in `kcare.conf`, the agent skips patchsets enabled in the last 7 days. `AUTO_UPDATE_DELAY` does the same for automatic updates only. Both take days (`7d`) or hours (`24h`), see [Sticky patches](/live-patching-services/#sticky-patches).

**The delay counts from when the patchset was first enabled in the feed.** Disabling and enabling it again, or redeploying it, doesn't restart the count.

**When no level in the feed is old enough, an agent that already runs patches stays on them.** ePortal answers it with the level it reports, and `kcarectl --info` reads, for example:

```text
Patch level 10 (release K20230101) is applied.
UPDATE_DELAY=7d may hold back newer patches.
```

That needs kcarectl 3.0-1 or later, reporting a level the feed serves. Any other agent gets no patches and reports that no patches are available for its kernel. That covers an older agent, a server with no patches loaded, and a level the feed doesn't serve.

**A feed has no level old enough in these cases:**

* the feed is new, or its servers moved to a feed whose patchsets are all younger than the delay;
* the feed or its business unit was deleted and created again;
* its patchsets came from importing a 3.x export, or a 4.0 export made before ePortal kept these dates;
* ePortal was upgraded to 4.0 less than the delay after a prune or a redeploy reset a patchset's date.

The `eportal.delay_current_level` metric counts these answers, see [ePortal Metrics](/eportal/metrics/#agent-latest-requests).

## Rolling Back Patches

To roll back a patchset, take it away in two places. In ePortal, stop the feed from serving it. Then, on every host that already loaded it, unload the patches. A host never moves down to a lower patch level until it unloads its patches or reboots, so the ePortal change alone leaves loaded hosts as they are.

This section covers:

* [How a rollback works](#how-a-rollback-works)
* [Roll back a feed](#roll-back-a-feed) in ePortal
* [Roll back a host](#roll-back-a-host) with `kcarectl`
* [Pin a host to a patchset](#pin-a-host-to-a-patchset)
* [Keep patches from coming back](#keep-patches-from-coming-back)
* [Example maintenance window](#example-maintenance-window)

The examples come from an AlmaLinux 9 host with `kernelcare` 3.12-2, registered to ePortal 4.0 with a key on a test feed. Two kernel patchsets on that feed carry patches for the host's kernel: `K20251014_24-signed` with patch level 2, and `K20251120_04-signed` with patch level 5.

### How a Rollback Works

**ePortal decides which patch level each feed offers, and the host decides whether to load it.** On every update, `kcarectl` asks ePortal for the highest patch level the host's feed serves for its kernel:

* **A higher level than the one loaded:** `kcarectl` loads it.
* **A lower level than the one loaded:** `kcarectl` ignores it and keeps the loaded patches.
* **No patches loaded:** `kcarectl` loads whatever level ePortal offers.

The same rule applies to `kcarectl --update` and to the update that cron runs every four hours. A reboot starts the kernel with no patches loaded, so the update at boot loads the level the feed serves. That holds for the default `UPDATE_POLICY=REMOTE`. With `UPDATE_POLICY=LOCAL` or `LOCAL_FIRST`, the update at boot loads the level the host loaded last, until you [unload and update it](#roll-back-a-host).

For example, the host below has patch level 5 loaded. The feed was then rolled back so that it serves level 2. The host's update keeps level 5:

```text
# kcarectl --update
Updates already downloaded
No updates are needed for this kernel
Patch level 5 (release K20251120_04-signed) is applied.
No newer patch is available to this server.
```

Userland patches behave the same way. When the feed stops serving a Userland patchset, processes that `kcarectl --lib-update` already patched keep their patches. The next `--lib-update` doesn't move them down. It reports the patches as applied if the feed still serves a lower level for those libraries, and prints `No patches were found.` only if it serves none. To see the level each process runs, use `kcarectl --lib-info`.

So a rollback is two steps:

1. [Roll back the feed](#roll-back-a-feed), so that hosts get the level you want.
2. [Unload the patches](#roll-back-a-host) on each host that loaded the newer level, and update it again.

### Roll Back a Feed

**To roll a feed back, open the patchset's Manage dialog and pick Disable down to this patchset on that feed.** The dialog is on Operate › Kernel patchsets, or on Operate › Userland patchsets for Userland patches. See [Manage patchset page](#manage-patchset-page) for every action in the dialog.

Pick the action by what should happen to the feed:

| Action | What the feed serves afterwards | Use it when |
|---|---|---|
| **Disable down to this patchset** | The highest level among the enabled patchsets older than this one. Automatic updates skip the disabled ones, but a newer patchset the feed doesn't serve yet can still arrive. | A patchset and everything after it must go. This is the usual rollback. |
| **Disable** | The highest level among the other enabled patchsets. Automatic updates skip this one. | Only this patchset must go. |
| **Undeploy down to this patchset** | The highest level among the enabled patchsets older than this one. An automatic update can deploy the removed ones again. | You want the patchsets off the feed and the feed has no **Auto Update**. |

**Allow a minute before you update hosts.** ePortal caches its answer to a host for one minute, so a host that asks within that minute can still get the old level.

To roll back from a script, call [Manage patchsets](/eportal-api/#manage-patchsets) with `action=disable-downto`:

```text
curl -X POST -u admin:<password> 'https://eportal.example.com/admin/api/patchsets/manage?patchset=K20251120_04-signed&feed=main&action=disable-downto'
```

To do the same on the main feed from the ePortal server, run `kc.eportal kcare unroll` (see [Manage patchset page](#manage-patchset-page)). On a [replicated SQLite cluster](/eportal/#replication), the command changes only the node it runs on: run it on every node, or use the Manage dialog or the API, which change every node:

```text
# kc.eportal kcare unroll K20251120_04-signed
```

**Hosts that already loaded the patchset keep it.** For example, after **Disable** and after **Disable down to this patchset**, the host above still runs level 5. It loads level 2 only once you [roll it back](#roll-back-a-host).

### Roll Back a Host

**To move a host back to the level its feed now serves, unload its patches and update it.** Run the commands as root on the host.

#### Unload Kernel Patches

To remove the kernel patches, run:

```text
# kcarectl --unload
KernelCare patches are unloaded.
```

To load the level the feed serves now, run:

```text
# kcarectl --update
Updates already downloaded
Patch level 2 applied. Effective kernel version 5.14.0-570.51.1.el9_6
Patch level 2 (release K20251014_24-signed) is applied.
No newer patch is available to this server.
```

To leave the host without patches, skip the update, and see [Keep patches from coming back](#keep-patches-from-coming-back).

A plain `--unload` works after the patchset was undeployed from the feed too.

#### When ePortal Can't Be Reached

**If the host can't reach ePortal, `--unload` stops and asks for `--force`.** Before it unloads, `kcarectl` downloads the fixups of the loaded patch level from ePortal. If that request fails, it unloads nothing. For example, on a host whose route to ePortal is blocked:

```text
# kcarectl --unload
Unable to retrieve fixups: '<urlopen error Request for `http://eportal.example.com/ecfed48a4a6329d9b2c0526e6c3a3628f44effd6/2/kpatch.fixups` failed: <urlopen error [Errno 13] Permission denied>>'. The unloading of patches has been interrupted. To proceed without fixups, use the --force flag.
```

The text after `failed:` names the network error, so it differs from host to host. To unload without the fixups, run:

```text
# kcarectl --unload --force
KernelCare patches are unloaded.
```

Like a plain `--unload`, `--force` first tries the download, with retries, so it can take a few minutes before it unloads. A feed that no longer serves the patchset is not a reason for `--force`: when ePortal answers that the fixups don't exist, a plain `--unload` goes on.

#### Unload Userland Patches

To remove the Userland patches from every patched process, run:

```text
# kcarectl --lib-unload
Userspace patches are unloaded.
```

To patch the processes again with the patchsets the feed serves now, run `kcarectl --lib-update`. See [Userland patching](/live-patching-services/#libcare) on the KernelCare page for the other `--lib-*` options.

#### Confirm the Result

**`kcarectl --info` shows the kernel patch level a host runs.** Its last lines name the level and the patchset it came from:

```text
# kcarectl --info
...
Patch level 2 (release K20251014_24-signed) is applied.
No newer patch is available to this server.
```

After `--unload`, it shows the level the feed offers:

```text
# kcarectl --info
No patch is applied.
Patch level 2 (release K20251014_24-signed) is available. Run 'kcarectl --update'.
```

`No newer patch is available` doesn't mean the host runs what the feed serves. A host that kept a higher level after a feed rollback prints it too. Compare the patchset name with the one you rolled back to.

**`kcarectl --lib-info` lists the patched processes.** It prints one JSON line with each process and the patch level of each library:

```text
# kcarectl --lib-info
{"result": [{"comm": "sshd", "pid": 1194, "libs": {"libcrypto.so.3.5.1": {"buildid": "d81ab826eda666a14d87062e5c331c2fae815931", "patchlvl": 2026111802}}}, ...]}
```

After `--lib-unload`, nothing is patched:

```text
# kcarectl --lib-info
No patched processes.
{"result": []}
```

### Pin a Host to a Patchset

**`STICKY_PATCHSET` holds a host's kernel patches at or below a patchset you name, whatever newer patchsets its feed serves.** ePortal then offers the highest level among the enabled patchsets whose names sort up to that one. Use it to hold back a few hosts while the rest of the feed moves on. The pin doesn't cover Userland patches: they follow the feed.

Set only one of `STICKY_PATCHSET`, `UPDATE_DELAY` (or `AUTO_UPDATE_DELAY`) and `STICKY_PATCH` on a host. With more than one set, `kcarectl` refuses to update, at boot too, so clear the others first, for example with `kcarectl --set-config UPDATE_DELAY=`.

To pin a host, run:

```text
# kcarectl --set-config STICKY_PATCHSET=K20251014_24-signed
```

The next update loads the pinned level, and `--info` names the setting:

```text
# kcarectl --update
Updates already downloaded
Patch level 2 applied. Effective kernel version 5.14.0-570.51.1.el9_6
Patch level 2 (release K20251014_24-signed) is applied.
STICKY_PATCHSET=K20251014_24-signed may hold back newer patches.
```

The pin holds for `--update`, for the cron update and at boot. `AUTO_STICKY_PATCHSET` pins only the cron and boot updates. See [Config options](/live-patching-services/#config-options).

**A pin doesn't move a host down.** A host that already runs a newer level keeps it, as after a feed rollback. To bring it down to the pin, run `kcarectl --unload` and then `kcarectl --update`.

To remove the pin, run:

```text
# kcarectl --set-config STICKY_PATCHSET=
```

### Keep Patches From Coming Back

**Two things load kernel patches without you: the cron job and the boot service.** Each has its own switch:

| What loads patches | When | How to stop it |
|---|---|---|
| `kcarectl -q --auto-update` from `/etc/cron.d/kcare-cron` | Every four hours | `kcarectl --disable-auto-update`, which sets `AUTO_UPDATE=NO` in `/etc/sysconfig/kcare/kcare.conf` |
| `kcare.service`, which runs `kcarectl --smart-update` | At every boot | `systemctl disable kcare` |

A [pin](#pin-a-host-to-a-patchset) limits the level both of them load, but doesn't stop them.

**`AUTO_UPDATE=NO` doesn't stop the update at boot.** For example, a host with `AUTO_UPDATE=NO`, unloaded and then rebooted, comes back with the highest level its feed serves. With `UPDATE_POLICY=LOCAL` or `LOCAL_FIRST`, it comes back with the level it loaded last:

```text
# kcarectl --info
...
Patch level 5 (release K20251120_04-signed) is applied.
No newer patch is available to this server.
```

To keep an unloaded host without patches across a reboot, run both:

```text
# kcarectl --disable-auto-update
# systemctl disable kcare
```

**On RPM-based systems, every install or upgrade of the `kernelcare` package enables `kcare.service` again.** After one, run `systemctl disable kcare` again if you still need it off. On Debian and Ubuntu, only a first install enables it.

To undo both, run:

```text
# systemctl enable kcare
# kcarectl --enable-auto-update
```

**Userland patches don't come back after a reboot unless you set that up.** The restarted processes run unpatched. A default install doesn't patch processes again on its own: `/etc/cron.d/libcare-cron` is empty, and `libcare-autostart.service` is disabled. If you turned either on, `LIB_AUTO_UPDATE=NO` makes it do nothing:

```text
# kcarectl --set-config LIB_AUTO_UPDATE=NO
```

### Example Maintenance Window

**This sequence rolls one feed back from `K20251120_04-signed` to the patchset before it, and moves its hosts down.** It runs through the steps above in order.

1. In ePortal, open **Manage** for `K20251120_04-signed` on Operate › Kernel patchsets. Set the feed to **Disable down to this patchset**, click **Apply**, check the servers in **Confirm deployment**, and confirm. If the feed's Userland patchsets must go too, do the same for the Userland patchset on Operate › Userland patchsets.
2. Wait a minute.
3. On each host of the feed, check what it runs:

   ```text
   # kcarectl --info
   ...
   Patch level 5 (release K20251120_04-signed) is applied.
   No newer patch is available to this server.
   ```

4. Unload the patches and update. The host loads the level the feed serves now:

   ```text
   # kcarectl --unload
   KernelCare patches are unloaded.
   # kcarectl --update
   Updates already downloaded
   Patch level 2 applied. Effective kernel version 5.14.0-570.51.1.el9_6
   Patch level 2 (release K20251014_24-signed) is applied.
   No newer patch is available to this server.
   ```

5. If you rolled back Userland patchsets in step 1, run `kcarectl --lib-unload` and then `kcarectl --lib-update`.
6. Once a fixed patchset is out, enable it on the feed. Hosts load it on their next cron update, or, a minute after you enable it, with `kcarectl --update`.
