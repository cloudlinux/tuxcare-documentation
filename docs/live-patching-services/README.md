---
sidebarDepth: 5
---

<!-- markdownlint-disable MD014 MD033 MD029 MD049 -->

# KernelCare

## KernelCare

:::tip Note
**KernelCare Plus** was the former name for this product. It reached end-of-life in March 2023 and was replaced by **KernelCare**, which was the previous supported offering. KernelCare includes everything KernelCare Plus provided, plus additional capabilities such as controlled patch rollout via ePortal, air-gapped environment support, and access to add-ons such as LibCare. If you see references to "KernelCare Plus" on invoices or in the CLN portal, these refer to the same product now marketed as KernelCare.
:::

KernelCare live patching enhances customers' vulnerability patching programs by providing live patches to the Linux kernel and, optionally (with an add-on), to critical userspace components. The systems are patched according to your patch deployment policy, allowing you to customize your patch management to align with the needs of your unique environment, whether online or air-gapped.

KernelCare can be extended with the LibCare add-on for live patching of critical userspace components.

The sections below describe KernelCare and LibCare live patching in more detail.

### KernelCare (kernel live patching)

#### Introduction

KernelCare is a live kernel patching product that provides security patches for a range of popular Linux kernels that can be installed without rebooting the system. It supports kernels of Enterprise Linux operating systems, i.e., RHEL, Oracle, Rocky, AlmaLinux, and CentOS, as well as Ubuntu and Debian. Each individual kernel receives new live patches for as long as the kernel vendor releases security updates for the series.

The KernelCare offering consists of the client application, the live patching service hosted by TuxCare, and an optional on-prem management server. The client application runs on machines, periodically checks for available patches, downloads, verifies, and installs them.

At the same time, complex enterprise environments often follow policies that require a gradual roll-out of updates to reduce risk or have high-security isolated environments that need to be updated. ePortal is an on-prem management server allowing organizations to define their rollout policy and remain in full control of which machines will get updated and when.

#### The live patching process

When a new vulnerability is detected in the Linux kernel, TuxCare creates a live patch addressing the vulnerability. After the live patch is made available, it is tested in TuxCare’s internal server farm and then promoted gradually to a series of testing tiers, ensuring that any released live patch has been tested sufficient time on live systems. Once the patch is released, systems that enable the KernelCare client will receive the patch over an authenticated channel and apply it.

#### ePortal

Many organizations have a gradual patch roll-out policy or maintain a strict policy on which systems get upgraded and when. With ePortal, an on-prem management server, you can use the patch roll-out policy of your choice while automatically deploying patches in your air-gapped environment - all with a simple user interface.

#### Live patching testing tiers

KernelCare delivers live patches to “tiers”. A tier is a target audience for the delivery of a patch. Your tier depends on whether your systems receive updates directly from the TuxCare Portal repository or use ePortal as a proxy to gradually roll out patches according to your patching policy. The differences are outlined below.

| TIER  | DESCRIPTION  |
|---|---|
| Internal  | For internal TuxCare use. Updates are first tested and then applied across TuxCare infrastructure to decrease the odds of a faulty patch making it to customer machines.  |
| TuxCare Portal  | Patches are delivered to these machines next.  |
| ePortal Customers  | Patches become available in the ePortal last. However, ePortal customers can customize the updates to receive them as soon as they become available in the test feed.  |

Our kernel team closely monitors the patch health internally before promoting it to the TuxCare Portal and further monitoring is done before promoting the patch to ePortal servers.

#### Kernel patching lifetime

KernelCare offers live patches for each individual kernel for as long as the kernel vendor releases security updates for the series. This allows you to enjoy continuous protection for your existing kernels without being bound by the kernel vendor’s release schedule when planning your maintenance windows.

#### Vulnerability coverage

During the lifecycle of an operating system, TuxCare makes commercially reasonable efforts to provide live patches for all vulnerability fixes provided by the vendor, irrespective of their vulnerability rating. We may also address vulnerabilities that haven't been addressed by the OS vendor if they gained significant attention and were being actively discussed, exploited (according to the [CISA list](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)), or researched by the cybersecurity community.

#### Target response rates

TuxCare is committed to delivering timely security updates. We aim to deliver live patches for all CVEs patched by the vendor within 10 days from when the vulnerability is publicly disclosed. This rapid response time significantly reduces the opportunity window for a potential attack and meets most security regulation requirements. However, a live patch for a vulnerability can be significantly more complex than an ordinary kernel patch, and due to the additional complexity, can take more time to develop and test.

#### Supported architectures

KernelCare is available for both x86-64 (Intel and AMD) and ARM64 architectures.

#### Supported Linux distros and kernels

Customers can find detailed information about supported kernels, Linux distributions, specific vulnerabilities, and live patches provided by KernelCare and LibCare for each of the supported Linux distributions at [https://patches.kernelcare.com/](https://patches.kernelcare.com/).

KernelCare supports only kernels from the vendor's stable repositories. Kernels from testing, beta, or pre-release repositories (for example, `updates-testing`) are not supported, and no live patches are available for them. To get live patches, use the latest kernel from the stable repository, or wait until the vendor moves the new kernel to the stable repository.

#### End-of-life (EOL) policy

TuxCare will stop supporting live patching for specific distros if there are no security advisories provided by the distro's vendor for the last 365 days. In this case, all customers running the affected distributions are notified about the upcoming EOL. Existing live patches for EOL distributions are available for the next 6 years after the EOL date.

#### Technical Support

All TuxCare live patching products include technical support provided according to the [TuxCare support policy](https://tuxcare.com/TuxCare-support-policy.pdf). It delivers 24/7/365 access to our engineers through the [TuxCare Support Portal](https://tuxcare.com/support-portal/) and to our online knowledge base.

#### Getting a trial license

You will need a trial activation key to be able to use the KernelCare. The trial license subscription will work for 30 days. You can request your free trial here [https://tuxcare.com/free-trial/](https://tuxcare.com/free-trial/).  
 
 If you have any questions regarding using your trial subscription, contact [sales@tuxcare.com](mailto:sales@tuxcare.com) and we will help.  
 
#### Installation

KernelCare is compatible with 64-bit versions of CloudLinuxOS/CentOS 6, 7 and 8, AlmaLinux/RHEL 6, 7, 8 and 9, Oracle Linux 6 and 7, Amazon Linux 1 and 2, Virtuozzo/PCS/OpenVZ 2.6.32, Debian 8, 9 and 10, Proxmox VE 5 and 6, Virt-SIG/Xen4CentOS 6 and 7, Ubuntu 14.04, 15.04, 16.04, 18.04 and 20.04 kernels. The list of compatible kernels can be found at the following link: [https://patches.kernelcare.com/](https://patches.kernelcare.com/)

If the server already receives live patches from Oracle Ksplice or Canonical Livepatch, follow [Switch from Oracle Ksplice](#switch-from-oracle-ksplice) or [Switch from Canonical Livepatch](#switch-from-canonical-livepatch) instead.

To install KernelCare, run the following as root:

```text
# curl -s -L https://kernelcare.com/installer | bash
```

or:

```text
# wget -qq -O - https://kernelcare.com/installer | bash
```

If you are using an IP-based license, nothing else is required to be done.

If you are using a key-based license, run:

```text
# kcarectl --register <KEY>
```

Where `KEY` is the registration key code string provided when you sign up for purchase or trial of the product.

If you are experiencing a `Key limit reached` error after the end of the trial period, you should first unregister the server by running:

```text
# kcarectl --unregister
```

To check if patches applied, run:

```text
# kcarectl --info
```

The software will automatically check for new patches every 4 hours.

If you would like to run update manually:

```text
# kcarectl --update
```

To check current kernel compatibility with KernelCare, use the following [script](https://raw.githubusercontent.com/iseletsk/kernelchecker/master/py/kc-compat.py) by running:

```text
$ curl -s -L https://kernelcare.com/checker | python
```

or:

```text
$ wget -qq -O - https://kernelcare.com/checker | python
```

#### Switch from Oracle Ksplice

Use these steps on a server that receives live patches from Oracle Ksplice.

The `ksplice2kcare` script replaces the Oracle Ksplice Uptrack client with KernelCare: it removes the applied Ksplice updates and the `uptrack` and `ksplice-uptrack` packages, then installs KernelCare. With a key-based license, it also registers the server and applies the latest patches.

The script runs only on x86_64 servers.

1. Check that KernelCare supports the running kernel

   ```text
   $ curl -s -L https://kernelcare.com/checker | python3
   ```

   The output is `COMPATIBLE` if KernelCare supports the kernel. If the output is different, do not run the script: it removes Ksplice before it installs KernelCare. Contact the [TuxCare Support Portal](https://tuxcare.com/support-portal/) instead.

2. Run the script

   Download the script: [https://patches.kernelcare.com/ksplice2kcare](https://patches.kernelcare.com/ksplice2kcare)

   With a key-based license, run the script with your KernelCare key. You can create or retrieve the key in the KernelCare Keys section of CLN.

   ```text
   # bash ksplice2kcare <KERNELCARE_KEY>
   ```

   With an IP-based license, add an IP license for the server first. Then run the script with the two letters `IP`, not the server's IP address:

   ```text
   # bash ksplice2kcare IP
   ```

   If Ksplice modules stay loaded after the script removes the updates, it waits 60 seconds and tries again, up to 3 times. To change this, edit `RETRY` and `SLEEP` in the script. To avoid waiting, run the script with `nohup`.

   When the script finishes, it prints `DONE`. `DONE` means only that the script removed Ksplice: the script prints it even if the KernelCare installation or registration fails. Check the result in the next step and in the full log, `/var/log/ksplice2kcare.log`. If Ksplice modules stay loaded after the last attempt, the script prints `Error removing ksplice modules` and exits with a non-zero code.

3. Verify that KernelCare has taken over

   Check that `lsmod` lists no Ksplice modules. The command prints nothing:

   ```text
   # lsmod | grep ksplice
   ```

   With an IP-based license, the script does not apply patches. Apply them now, or KernelCare applies them at its next automatic check:

   ```text
   # kcarectl --update
   ```

   Check the patch status:

   ```text
   # kcarectl --status; echo $?
   ```

   Exit code `0` means the kernel is at the latest patch level. For other exit codes, see [kcarectl](#kcarectl).

4. Roll back to Ksplice

   Unload the KernelCare patches:

   ```text
   # kcarectl --unload
   ```

   Remove KernelCare as described in [Uninstalling](#uninstalling). Then install the Ksplice client again as described in [Installing the Ksplice Client From ULN](https://docs.oracle.com/en/operating-systems/oracle-linux/ksplice-user/ksplice-InstallingtheKspliceClientsFromULN.html) in the Oracle Linux Ksplice User's Guide.

#### Switch from Canonical Livepatch

Use these steps on an Ubuntu server with Ubuntu Pro that receives live patches from Canonical Livepatch.

::: warning
KernelCare is not compatible with Canonical Livepatch: do not run both on the same server.
:::

1. Check that KernelCare supports the running kernel

   ```text
   $ curl -s -L https://kernelcare.com/checker | python3
   ```

   The output is `COMPATIBLE` if KernelCare supports the kernel. If the output is different, keep Canonical Livepatch and contact the [TuxCare Support Portal](https://tuxcare.com/support-portal/).

2. Disable Canonical Livepatch

   ```text
   # pro disable livepatch
   ```

   Check that the `livepatch` row in the output no longer shows `enabled`:

   ```text
   # pro status
   ```

3. Install KernelCare

   ```text
   # curl -s -L https://kernelcare.com/installer | bash
   ```

   With a key-based license, register the server with your KernelCare key. With an IP-based license, skip this command.

   ```text
   # kcarectl --register <KEY>
   ```

4. Verify that KernelCare has taken over

   Apply the latest patches:

   ```text
   # kcarectl --update
   ```

   Check the patch status:

   ```text
   # kcarectl --status; echo $?
   ```

   Exit code `0` means the kernel is at the latest patch level. For other exit codes, see [kcarectl](#kcarectl).

   List the applied patches:

   ```text
   # kcarectl --patch-info
   ```

5. Roll back to Canonical Livepatch

   Unload the KernelCare patches:

   ```text
   # kcarectl --unload
   ```

   Remove KernelCare as described in [Uninstalling](#uninstalling). Then enable Canonical Livepatch again:

   ```text
   # pro enable livepatch
   ```

   The output includes `Canonical livepatch enabled.`

#### Update

To update the agent package to the latest version use:

* For rpm-based distributions (CentOS, RedHat, etc):

```text
# yum install -y kernelcare
```

or:

```text
# dnf install -y kernelcare
```

* For apt-based distributions (Debian, Ubuntu, etc):

```text
# apt-get install kernelcare
```

or:

```text
# apt install kernelcare
```

#### Uninstalling

To uninstall KernelCare, run the following as root:

* For CloudLinux, CentOS, RHEL, Virtuozzo, OpenVZ:

```text
# yum remove kernelcare
```

or:

```text
# dnf remove kernelcare
```

* For Ubuntu, Debian, Proxmox VE:

```text
# apt-get remove kernelcare
```

or:

```text
# apt purge kernelcare
```

This will also unlink the system from its activation key (provided there is network connectivity to the CLN Portal). However, you'll need to remove the license from the CLN Portal manually if you don't plan to use the service anymore.

#### Basic management

To disable automatic updates, edit the file `/etc/sysconfig/kcare/kcare.conf`

```text
AUTO_UPDATE=False
```

:::tip Note
`AUTO_UPDATE=False` stops the cron updates only. The `/etc/cron.d/kcare-cron` entry stays: the cron job still invokes `kcarectl -q --auto-update`, but neither downloads nor applies patches. Deleting that file is not a persistent workaround, as the agent package re-creates it on install and upgrade.

At boot, `kcare.service` still loads patches, whatever `AUTO_UPDATE` says. To keep a host without patches across a reboot, also run `systemctl disable kcare`. On RPM-based systems, a reinstall or upgrade of the `kernelcare` package enables the service again. See [Keep patches from coming back](/eportal/patchsets/#keep-patches-from-coming-back).
:::

To check the updated 'effective' version, run:

```text
# kcarectl --uname
```

We provide a convenience script `/usr/bin/kcare-uname` that has same syntax as `uname`

To see applied patches, run:

```text
# kcarectl --patch-info
```

To roll back patches on a host, or on the hosts of an ePortal feed, see [Rolling back patches](/eportal/patchsets/#rolling-back-patches).

#### Command line tools

`/usr/bin/kcarectl` - Manage KernelCare patches for your kernel.

`/usr/bin/kcare-uname` - Print certain system information.

##### kcarectl

| Option | Description |
|-|-|
|`-i, --info` | Display information about patches installed by KernelCare.|
|`-u, --update` | Download latest patches, and apply them to current kernel.|
|`--smart-update  [since 1.6]` | The same as --update, but uses [UPDATE_POLICY](/live-patching-services/#config-options) to decide where to get patches.|
|`--unload` | Unload patches.|
|`--auto-update` | Check if update is needed and update.|
|`--patch-info` | Lists applied patches.|
| `--status` | Return a status of an update. Refer to the exit code: `0` - host is updated to latest patch level, `1` - there are no applied patches, `2` - there are new not applied patches, `3` - kernel is unsupported |
|`--force  [since 2.3]` | When used with update, forces applying the patch even if unable to freeze some threads.|
|`--uname` | Prints safe kernel version.|
|`--license-info` | Output current license info.|
|`--register KEY` | Register using KernelCare Key.|
|`--register-autoretry [since 2.5]` | If registration fails retries registration indefinitely.|
|`--unregister` | Unregister from KernelCare for Key based servers.|
|`--userspace-update [PATCHES]` | Download latest patches and apply them to the corresponding userspace processes. Сan be set so that only certain types of patches are applied.|
|`--test` | Try test builds instead of production builds (deprecated, use --prefix=test instead).|
|`--prefix` | Patch source prefix, used to test different builds, by downloading builds from a different location, based on prefix (v2.2+)|
|`--version` | Print KernelCare version.|
|`--nosignature` | Don't check the signatures of the patchset files this command downloads, for example with `--update`. `kcare.conf` has no setting for it. The patchset files it downloads stay in the cache under `/var/cache/kcare/`, and later runs load that patchset without checking its signatures again.|
|`--set-monitoring-key` | Set monitoring key for IP based licenses. 16 to 32 characters, alphanumeric only [version 2.1+]|
|`--freezer  [since 2.3]` | none: don't freeze any threads; full: freeze all threads; smart: freezes only threads that need to be frozen for patching. If option is not selected, best freezer method is chosen automatically.|
|`--check [since 2.4-1]` | Check if new patchset is available, without updating. Exit code 0 means there is a new kernel. 1 when there is no new kernel.|
|`--doctor [since 2.6]` | Send a report to the TuxCare support staff for diagnostics.|
|`--set-patch-type extra` | To enable extra patches.|
|`--set-patch-type free` | To enable free patches.|
|`--set-sticky-patch SET_STICKY_PATCH` | Set patch to stick to date in format DDMMYY or retrieve it from KEY if set to KEY (no support for ePortal). Empty to unstick. More info at [Sticky Patches](/live-patching-services/#sticky-patches).|
|`--tag COMMAND` | Adds an extra _Tag_ field for a server. COMMAND is a user-defined parameter.|

:::tip Note
Currently available userspace patch type is `libs`. To apply patches only for shared libraries, use `--userspace-update libs`.
:::

:::tip Note
Since `kernelcare` 2.65-1, `kcarectl` has no `--import-key` option. It checks signatures against the TuxCare keys that the `kernelcare` package installs, so there is no key to import.
:::

##### kcare-uname

Print certain system information. Default is `-s`

| Option | Description |
|-|-|
|`-a, --all` | print all information in the following order, except omit `-p` and `-i` if unknown|
|`-s, --kernel-name` | print the kernel name|
|`-n, --nodename` | print the network node hostname|
|`-r, --kernel-release` | print the kernel release|
|`-v, --kernel-version` | print the kernel version|
|`-m, --machine` | print the machine hardware name|
|`-p, --processor` | print the processor type or `unknown`|
|`-i, --hardware-platform` | print the hardware platform or `unknown`|
|`-o, --operating-system` | print the operating system|
|`--help` | display this help and exit|
|`--version` | output version information and exit|

##### kernelcare doctor

This tool collects essential information about the KernelCare environment and sends it to the support team.

```text
# kcarectl --doctor

Generating report...
Uploading...
Key: FRWf74Zw11111111.83991334-1111-1111-1111-681ddd653e5f
Please, provide above mentioned key to KernelCare Support Team
```

The command generates a report and prints out the ID which could be linked to a support ticket.

:::tip Note
If there was a connection problem during uploading the report, the report will be stored locally as `/root/cl-report`. This file should be sent to the support team manually.
:::

#### Config options

`kcarectl` behavior can be configured using `/etc/sysconfig/kcare/kcare.conf`

| Parameter | Description |
|-|-|
|`AUTO_UPDATE=YES\|NO` | `YES` - enable auto-update; `NO` - disable auto-update.|
|`PATCH_METHOD=SMART\|FULL\|FREEZE\|NONE\|NOFREEZE` | How processes are frozen while a patch is applied or removed. Case does not matter. Any other value, such as `NORMAL`, fails the update with `freezer style detection error`, and no patches are applied.<br>Not set (default) - the smart freezer, with a fallback to the full freezer. The fallback happens when a kernel thread runs the code being patched, and on the last retry. If a module listed in `/etc/sysconfig/kcare/freezer.modules.blacklist` is loaded, there is no fallback.<br>`SMART` - the smart freezer only: it freezes just the threads that run the code being patched, and never switches to the full freezer. [kernelcare 2.3+]<br>`FULL` or `FREEZE` - the full freezer: while the patch is applied, it freezes all user-space processes and every kernel thread that can be frozen. On clusters that reset a node when its heartbeat stops, such as Proxmox VE HA, the freeze can trigger that reset. To keep the default from falling back to the full freezer, set `SMART`.<br>`NONE` or `NOFREEZE` - no freezer: nothing is frozen, and the patch is applied only once no thread runs the code being patched.|
|`KPATCH_RETRIES=<1-40>` | How many times to try applying or removing a patch while threads still run the code being patched. Default: 40. [kernelcare 3.9+]|
|`KPATCH_TIMEOUT_SEC=<seconds>` | The longest time, in seconds, to wait for a patch to be applied or removed. At least 1. Default: 300. [kernelcare 3.9+]|
|`PATCH_SERVER` | Server to use to download patches.|
|`REGISTRATION_URL` | Licensing server.|
|`PREFIX=prefix` | Patch source prefix, used to test different builds, by downloading builds from a different location, based on prefix [kernelcare 2.2+]|
|`UPDATE_POLICY=REMOTE\|LOCAL\|LOCAL_FIRST` | Depending on the policy, on server startup, use:<br>`REMOTE` - (default) patches from patch server.<br>`LOCAL` - only locally cached patches, if none cached (caching is done automatically) - do nothing.<br>`LOCAL_FIRST` - see if locally cached patches exist, and load them. If not, try getting them from remote server.|
|`IGNORE_UNKNOWN_KERNEL=True\|False` | Don't provide notification if unknown kernel on auto-update. [kernelcare 2.5+]|
|`IGNORE_FEATURE_FLAGS=True\|False` | `True` - ignore the settings that the patch server or ePortal sends. See [Settings the patch server can change](#settings-the-patch-server-can-change). False by default.|
|`LOAD_KCARE_SYSCTL` | Controls if `/etc/sysconfig/kcare/sysctl.conf` will be loaded on patchset load. True by default. [kernelcare 2.7+]|
|`STICKY_PATCH=KEY` | Retrieve sticky patch from `KEY` (see CLN, Key Edit); not supported for IP based servers or ePortal.|
|`STICKY_PATCH=DDMMYY` | Stick patch to a particular date. More info at [Sticky Patches](/live-patching-services/#sticky-patches).|
|`[AUTO_]UPDATE_DELAY=<num>h\|<num>d` | Use patchsets not newer than specified time. For example `24h` or `2d`. `AUTO_UPDATE_DELAY` works for `auto` and `smart` modes. `UPDATE_DELAY` works for all modes. [kernelcare 2.82+]|
|`[AUTO_]STICKY_PATCHSET=<patchset>`| Use patchsets not newer than specified value. For example `K20230908_02`. `AUTO_STICKY_PATCHSET` works for `auto` and `smart` modes. `STICKY_PATCHSET` works for all modes. [kernelcare 2.82+]|
|`REPORT_FQDN=True\|False` | Force using Fully Qualified Domain as a hostname. False by default.|
|`FORCE_GID=N`|Use this group ID for symlink protection patch. By default, it's 48 (default Apache user GID) or 99 (`nobody` user)|
|`USERSPACE_PATCHES=libs`| Define which userspace patches will be applyed by default|

##### Settings the patch server can change

The patch server can change the `kcarectl` settings listed below on a host, and no others. It sends them as `KC-Flag-<Name>` response headers, with `1` for on and `0` for off. For example, `KC-Flag-Send-Perf-Metrics: 1` turns `SEND_PERF_METRICS` on. ePortal passes on the flags it receives from its patch source. `kcarectl` keeps the flags from the latest response in `/var/cache/kcare/feature_flags.json` and applies them on every run.

A value set in `/etc/sysconfig/kcare/kcare.conf` wins over a flag. Each setting below is also a `kcare.conf` option that takes `True` or `False`. To ignore every flag, set `IGNORE_FEATURE_FLAGS=True` in `kcare.conf`.

A flag can't turn signature checks off. Only the `--nosignature` option of [kcarectl](#kcarectl) skips them.

| Setting | Default | When on |
|-|-|-|
|`USE_CONTENT_FILE_V3` | On | `kcarectl` checks each downloaded patch file against its SHA-256 hash in `release.content.json`, a signed list of the patchset's files. When off, or if the patchset has no `release.content.json`, it checks each file's own signature instead.|
|`FORCE_JSON_SIG_V3` | On | `kcarectl` downloads a file's `.json-sig` signature first, and the `.sig` signature only if there is no `.json-sig`. When off, it tries `.sig` first.|
|`ENABLE_CRASHREPORTER` | Off | The crash reporter of the `kcare` kernel module is on. It writes its dumps to `/var/cache/kcare/dumps`, or to the directory set in `KDUMPS_DIR`.|
|`KMSG_OUTPUT` | On | The crash reporter saves kernel messages (`kmsg*.log`).|
|`KCORE_OUTPUT` | On | The crash reporter saves a kernel memory dump (`kcore*.dump`).|
|`SEND_PERF_METRICS` | Off | Each kernel check-in carries performance metrics: load average, memory, CPU, the number of KVM virtual machines, processes and open files, and the TCP and UDP connection counts.|
|`SEND_EDF_EVENTS` | Off | After each kernel check-in, `kcarectl` uploads new events from the exploit detection framework log (`/proc/edf/log`), the EDF counters and the check-in data to the patch server.|
|`KERNEL_ANOMALY_REPORT_ENABLE` | Off | If the first update after a reboot suggests that the host crashed soon after a patch update, `kcarectl` uploads a kernel anomaly report to the patch server. The report includes system logs, `kcarectl.log`, `dmesg`, `/proc/version`, the loaded kernel modules, the package list, `dpkg.log` where present, `kcare.conf` and the check-in data. It also includes `/etc/kdump.conf`, file listings of `/var/cache/kcare/` and the kdump directory, and recent kdump and crash reporter logs.|
|`FORCE_DOCTOR_FALLBACK` | Off | `kcarectl --doctor` uses the legacy flow: it downloads the signed `doctor.sh` from the patch server and runs it. If the download or the signature check fails, it runs the installed `kcdoctor.sh` instead.|

#### Disabling some patches

Some patches might affect the functioning of the system, and we created a way to disable them.

This is done via the `sysctl` command.

When new patchsets load, KernelCare sysctl options get reset. To prevent that we added a file:

`/etc/sysconfig/kcare/sysctl.conf`

Options in this file will be loaded automatically on new patchset load.

To disable loading these options, specify `LOAD_KCARE_SYSCTL=0` in `/etc/sysconfig/kcare/kcare.conf`

To disable the patch, set the corresponding kcare option to `1`

Patches that can be disabled:

|Patch |  _sysctl_ option|
|-|-|
|CVE-2015-5157 | kcare_modify_ldt|

#### Extra patchset

::: tip Note
KernelCare 2.12-5 or higher
:::

KernelCare Extra patchset includes all the security fixes from KernelCare for AlmaLinux, CentOS 6, CentOS 7, and CentOS 8 as well as symlink protection and the IPSet bugfix for CentOS 6.

To enable extra patches and apply updates, run:

```text
# kcarectl --set-patch-type extra --update
```

To enable extra patches without an update, run:

```text
# kcarectl --set-patch-type extra
```

The 'extra' patch will be applied on the next automatic update.

To see details, run:

```text
# kcarectl --patch-info
```

You should see something similar to:

```text
OS: centos6
kernel: kernel-2.6.32-696.6.3.el6
time: 2017-07-31 22:46:22
uname: 2.6.32-696.6.3.el6

kpatch-name: 2.6.32/symlink-protection.patch
kpatch-description: symlink protection // If you see this patch, it mean that you can enable symlink protection.
kpatch-kernel: kernel-2.6.32-279.2.1.el6
kpatch-cve: N/A
kpatch-cvss: N/A
kpatch-cve-url: N/A
kpatch-patch-url: https://gerrit.cloudlinux.com/#/c/16508/

kpatch-name: 2.6.32/symlink-protection.kpatch-1.patch
kpatch-description: symlink protection (kpatch adaptation)
kpatch-kernel: kernel-2.6.32-279.2.1.el6
kpatch-cve: N/A
kpatch-cvss: N/A
kpatch-cve-url: N/A
kpatch-patch-url: https://gerrit.cloudlinux.com/#/c/16508/

kpatch-name: 2.6.32/ipset-fix-list-shrinking.patch
kpatch-description: fix ipset list shrinking for no reason
kpatch-kernel: N/A
kpatch-cve: N/A
kpatch-cvss: N/A
kpatch-cve-url: N/A
kpatch-patch-url: https://bugs.centos.org/view.php?id=13499
```

To enable Symlink Owner Match Protection, add `fs.enforce_symlinksifowner=1` to `/etc/sysconfig/kcare/sysctl.conf` and run:

```text
# sysctl -p /etc/sysconfig/kcare/sysctl.conf
```

#### Sticky patches

:::tip Note
This functionality is not available for ePortal customers. If you are using ePortal, please use [Feeds](/eportal/patchsets/#feed-management) instead.
:::

:::tip Note
Since v2.82 there is a more convenient way to specify the latest available release via the `[AUTO_]STICKY_PATCHSET` and `[AUTO_]UPDATE_DELAY` configuration options. It also works with recent ePortal versions (v2.3+).
:::

Sometimes you don't want to use the latest patches, and you'd like to control which patches are get installed instead. For example, you have tested the patch released on 25th of May 2018 and want to use that patch across all servers.

You can do it by setting `STICKY_PATCH=25052018` (DDMMYYYY format, DDMMYY and YYYY-mm-dd are also valid) in `/etc/sysconfig/kcare/kcare.conf`, this guarantees that when `kcarectl --update` or `kcarectl --auto-update` is called, you will get patches from that date and not the newest patches.

Alternatively, you can set `STICKY_PATCH=KEY`, this way you can control the date from which patches will be applied using KernelCare keys in CLN. On update, the actual date will be retrieved from CLN (from Key settings) for the key used to register a particular server (not supported for IP based servers).

This is very useful if you want to test patches in QA first and later roll them out to production without doing any changes on the systems.

Here is how you can do that:

* Set `STICKY_PATCH=KEY` on all your servers.
* Register QA servers with one KEY, and Production servers with ANOTHER key.
* Then, stop new updates for Production servers. In CLN set `Sticky Tag` to `yesterday`. You can do it by editing KEY in CLN in DDMMYY format.
* Now, for example, let's use patches as of 03052018 (DDMMYYYY format). Set them for your QA server key. On the next auto-update, your QA servers will get those patches (auto-updates are typically every 4 hours).

Once you are happy with these patches, set the same Sticky Tag for Production servers key. In 4 hours your production servers should be updated to the same patches that QA servers were.

##### How to find a proper sticky patch name

Let's assume that you have a kernel patch that you want to "stick" with. All you need is to find a proper label for that patch.

![KernelCare patch page for kernel-5.4.0-1019.19 with the release date 2020-09-16 highlighted](/images/sticky-proper-label.png)

As you can see, the patch was released at 2020-09-16 (16th September 2020). And if you apply a supported date format, it becomes `16092020`, that will be the sticky patch value.

#### Scanning for vulnerabilities

Identifying the vulnerabilities that apply to your systems is an important task for IT and InfoSec teams, and at TuxCare we make it easy. KernelCare live patching is integrated natively with vulnerability scanners including Tenable Nessus, Qualys, Rapid7 and many others.

##### How to use a vulnerability scanner with KernelCare

It's rather simple. New scan results after installing a package and applying a patchset should not show any kernel CVEs that are handled by KernelCare.

For example, Nessus for an old kernel shows a lot of detected CVEs before apply live patches:

![Nessus scan results before live patching, listing several high-severity CentOS 7 kernel advisories](/images/scanner-manipulation-before.png)

After the live patches were applied, there are no kernel-related CVEs:

![Nessus scan results after live patching, with no kernel advisories in the list](/images/scanner-manipulation-after.png)

##### What if my scanner is producing false positives?

If your scanner produces incorrect results due to not being KernelCare aware, we have a solution that works at the OS level to report the correct information to the rpm/dpkg/uname commands; namely `kcare-scanner-interface`

If you are using a scanner agent the defaults usually work and you can configure the scanner interface like so:

```text
# kcare-scanner-interface init

Resetting.
Setting up scanner agents
Done.
```

If you are using SSH credentials-based scanning, then you can configure the scanner interface like so - where user1 and user2 are the usernames your vulnerability scanner will ssh/sudo as:

```text
# kcare-scanner-interface init user1 user2

Resetting.
Setting up a scanner-interface for user1
Setting up a scanner-interface for user2
Setting up scanner agents
Done.
```

To disable the scanner interface run:

```text
# kcare-scanner-interface disable
```

We don't recommend enabling the scanner interface as root, as the root user's command output should not be changed in this way. If your scanner elevates privileges after logging in via SSH, only `sudo` can be used and not `su`

::: tip Note
sudo is not installed by default on some distributions like CentOS 6 but is the default privilege escalation method for all Ubuntu versions. If you do install sudo, be sure to review the configuration in /etc/sudoers and any `@include` files.
:::

##### How to use OpenSCAP with KernelCare

OpenSCAP is an open source vulnerability scanner and compliance tool and it can be used to scan a system protected by KernelCare. The following commands show how to use OpenSCAP to produce a vulnerability report for a system.

```text
$ source /etc/os-release
$ wget https://patches.kernelcare.com/oval/com.kernelcare.${ID}.${VERSION_ID}.xml
$ oscap oval eval --report report.htm com.kernelcare.${ID}.${VERSION_ID}.xml
```

#### How KernelCare verifies patches

`kcarectl` loads a patch only after it checks that TuxCare signed it. The keys it checks against come with the `kernelcare` package, not from the server that sends the patch. So a patch server, an ePortal, or anything between them and the host can't get the host to load a patch that TuxCare didn't sign.

##### Signing keys

TuxCare signs patches with two levels of keys, and `kcarectl` checks a `.json-sig` signature against both:

* **Root keys.** The `kernelcare` package installs the public parts of three RSA-4096 root keys in `/var/lib/kcare/gpg/root-keys.json`.
* **Release keys.** TuxCare signs each patchset with an RSA-4096 release key. At least two of the three root keys must sign the release key.

A `.json-sig` signature file carries the release key, the root keys' signatures of it, and the release key's signature of the file. So TuxCare can change its release key without a new `kernelcare` package.

`root-keys.json` also sets a minimum serial number for release keys (`min_serial`). `kcarectl` refuses a release key with a lower serial number, so a newer `kernelcare` package can revoke an older release key.

A file can also have an older-style `.sig` signature. `kcarectl` checks a `.sig` file against a single TuxCare key, `/var/lib/kcare/gpg/kcare_pub.key`, which the `kernelcare` package also installs.

##### What kcarectl checks

A patchset comes with a signed list of its files, `release.content.json`, which holds the size and SHA-256 hash of each file. When `kcarectl --update` downloads a patch, it checks two things in order:

1. **The list's signature.** `kcarectl` downloads `release.content.json` and its signature file. A `.json-sig` signature is valid if all of these hold:
   * the release key in it is an RSA-4096 key with a serial number of at least `min_serial`;
   * at least two root keys from `root-keys.json` signed the release key;
   * the release key signed `release.content.json`.

   An older-style `.sig` signature is checked as [Signing keys](#signing-keys) describes.
2. **Each file's hash.** For every file it downloads, `kcarectl` compares the file's SHA-256 hash with the hash the list gives for that file's path. This covers the patch, its description, fixup files, and the `kcare` kernel module. A file that isn't on the list fails too.

If a patchset has no `release.content.json`, `kcarectl` checks each file's own signature instead.

LibCare userspace patches go through the same checks.

##### When a check fails

`kcarectl` doesn't use a file that fails a check. It tries the download up to four times in all, because a cut-off download fails the same way. If the file still fails, the update stops with an error such as `Bad Signature: ...` or `Invalid checksum: ...`. The patches already loaded stay loaded.

##### What the patch server can change

The patch server can choose which of the checks above `kcarectl` uses, but it can't turn them off:

* **Settings it can push.** The patch server can push `USE_CONTENT_FILE_V3` and `FORCE_JSON_SIG_V3`, which change how `kcarectl` checks files. ePortal has no option to set them: it only passes on what its Patch Source sends. Every check is still against a TuxCare key that the `kernelcare` package installed.
* **What only the host can do.** The `kcarectl` option `--nosignature` skips the signature checks for the files that command downloads. No server setting and no `kcare.conf` option does that.

##### What a signature doesn't prove

A signature proves that TuxCare built the file and that nobody changed it. It doesn't prove that the patchset is the newest one.

To update, `kcarectl` asks its update server which patch level to load. The update server is your ePortal, or the TuxCare patch server if the host doesn't use ePortal. That answer isn't signed, so `kcarectl` can't tell whether a newer level exists. The update server can name an older level, or answer that there is no patch.

If the update server names an older kernel patch level, the result depends on what the host has loaded:

* **A newer level is loaded.** The host keeps it. `kcarectl` never replaces a loaded kernel patch with an older one.
* **No kernel patch is loaded**, for example after a reboot or `kcarectl --unload`. The host loads the older level. TuxCare signed that level too, but it lacks the fixes from the newer ones.

##### ePortal and patch signatures

ePortal passes TuxCare's signed files to agents unchanged. It doesn't sign patches and holds no patch-signing key. It doesn't check patch signatures either: the agents do.

* **Downloaded and offline patchsets.** ePortal unpacks a patchset archive whole, with `release.content.json` and its signature files. This applies to archives it downloads from its Patch Source and to archives deployed with `kc.eportal kcare deploy`.
* **Cache mode.** ePortal passes on the files it gets from its Patch Source, and caches them as they are.
* **Updated signatures.** When TuxCare changes its release key, it signs the file lists of existing patchsets again with the new key. See [How ePortal gets updated signatures](#how-eportal-gets-updated-signatures).

So an ePortal administrator who changes the Patch Source URL, or deploys an archive from a file, can't get agents to load a patch that TuxCare didn't sign. They can choose which TuxCare-signed patchsets hosts get, as [What a signature doesn't prove](#what-a-signature-doesnt-prove) describes.

ePortal also has a signing key of its own, for sign-in sessions and agent registration tokens. That key has nothing to do with patches.

###### How ePortal gets updated signatures

By policy, a TuxCare release key expires after two years, and TuxCare replaces it with a new one. Patchsets released before the change still carry signatures made with the old key. A newer `kernelcare` package can refuse that key by raising `min_serial` (see [Signing keys](#signing-keys)), and its `kcarectl` would then refuse those patchsets too.

To keep them usable, TuxCare signs their `release.content.json` files again with the new key and publishes the new signature files as one archive. The patches themselves don't change, so ePortal doesn't download the patchsets again. It gets only the archive:

1. Every 10 minutes, ePortal asks its Patch Source for the name and SHA-256 hash of the latest signature archive. The `AUTO_UPDATE_PERIOD` setting changes the interval, and `0` turns the automatic check off.
2. If ePortal doesn't have that archive yet, it downloads it, checks its hash, and unpacks it into a directory of its own. The patchset files stay as they were.
3. When an agent asks for a signature file, ePortal looks in that directory first. If the file isn't there, ePortal sends the one that came with the patchset.

With several ePortal nodes, each node does this for itself.

To check for a new archive right away, run:

```
kc.eportal signatures update
```

In cache mode, agents get kernel and LibCare signature files from the Patch Source through ePortal, so they get the updated ones without these steps.

#### UEFI Secure Boot Support 

KernelCare supports systems with Secure Boot enabled in UEFI firmware. KernelCare signs its kernel modules, so the Secure Boot trust chain must include the KernelCare certificates. You can use the automated setup method (recommended), which uses certificates embedded in a Microsoft-signed helper binary, or manually add the public certificates to the MOK database.

:::warning
The certificate KernelCare has signed its kernel modules with since 2022 expires on 2027-01-13. To find out whether a host with Secure Boot enabled needs the certificate that replaces it, see [KernelCare key change on 2027-01-13](#kernelcare-key-change-on-2027-01-13).
:::

#### Automated Setup (Recommended)

The automated setup method uses a Microsoft-signed helper binary that automatically injects the KernelCare certificate into the Secure Boot trust chain at boot time. This eliminates the need for manual MOK enrollment. The KernelCare Agent package (version 3.0-2 or later) includes this helper binary and a setup script that configures it.

**Supported Distributions:**

The automated setup method is supported on systems with EFI boot, shim installed, and Secure Boot enabled:

* **RPM-based distributions:** RHEL, CentOS, AlmaLinux, Rocky Linux, Oracle Linux, CloudLinux and Amazon Linux.
* **Debian and Ubuntu,** from KernelCare Agent 3.4-1.

**Setup steps:**

1. Update the KernelCare Agent to version 3.12-1 or later. Versions from 3.0-2 include the helper binary, but only 3.12-1 and later include the certificate valid from 2027-01-13 to 2032-01-13.

2. Run the setup script as root:

```bash
$ /usr/share/kcare/secure_boot/setup_kcare_certs.sh
```

The script verifies the EFI system partition and shim bootloader are present, then places the helper binary in the appropriate location.

3. Reboot the system. The helper binary injects the KernelCare certificates during the boot process.

From KernelCare Agent 3.12-1, the helper binary carries two certificates. One is valid from 2022-01-14 to 2027-01-13, and the other from 2027-01-13 to 2032-01-13. The upgrade to 3.12-1, and every upgrade after it, updates a helper binary that `setup_kcare_certs.sh` installed earlier. Next to shim older than 16.0, the upgrade leaves the helper binary as it is and prints why. So does `setup_kcare_certs.sh` before 2027-01-13. See [KernelCare key change on 2027-01-13](#kernelcare-key-change-on-2027-01-13).

On aarch64, the firmware must trust Microsoft UEFI CA 2023. The aarch64 helper binary is signed by that CA only.

#### Manual Setup

**Supported Distributions:**

This method of adding a certificate with `mokutil` is supported on systems that use UEFI Secure Boot with the standard shim and MOK stack.

If you need to set up the certificates manually or are using an older KernelCare Agent version:

1. The KernelCare Agent package contains the public certificate valid from 2022-01-14 to 2027-01-13 at `/usr/libexec/kcare/kernelcare_pub.der`. For older versions, download it to that location:

```bash
curl -o /usr/libexec/kcare/kernelcare_pub.der https://patches.kernelcare.com/kernelcare_pub.der
```

   The package does not contain the certificate valid from 2027-01-13 to 2032-01-13. Download it next to the first one:

```bash
curl -o /usr/libexec/kcare/kernelcare_pub_longterm_2032.der https://patches.kernelcare.com/kernelcare_pub_longterm_2032.der
```

2. Use `mokutil` as root to add both certificates to the UEFI firmware as MOKs:

```bash
$ mokutil --import /usr/libexec/kcare/kernelcare_pub.der /usr/libexec/kcare/kernelcare_pub_longterm_2032.der
 input password:
 input password again:
```

If you don't have a MOK password, `mokutil` will ask you to create one. The password is temporary and will be used on the next boot.

3. Reboot your machine to enter the MOK manager EFI utility.

   First, go down to the 'Enroll Mok':

![Perform MOK management menu with Enroll MOK selected](/images/uefi-enroll-mok.png "Select Enroll MOK")

Then the firmware gives you the option of viewing the new MOK or continuing. Let's continue.

![Enroll MOK menu with Continue selected](/images/uefi-continue.png "Select Continue")

It then asks you to confirm the enrollment.

![Enroll the key(s)? prompt with Yes selected](/images/uefi-yes.png "Select Yes")

Then you will need to enter the password you used when running `mokutil --import`.

![Enroll the key(s)? password prompt](/images/uefi-password.png "Enter the password")

Finally, the firmware will ask you to reboot.

![The system must now be rebooted message with OK selected](/images/uefi-ok.png "Select OK")

#### Verification

After completing either setup method and rebooting, verify the certificates were enrolled successfully:

```bash
$ mokutil --list-enrolled | egrep -i 'SHA1|Issuer'
```

In some cases, the enrolled key may not appear in the mokutil output but can be verified with:

```bash
$ dmesg | grep -i 'cloud linux'
[   0.722149] EFI: Loaded cert 'Cloud Linux Software, Inc: Kernel Module Signing Key: 12ff0613c0f80cfba3b2f8eba71ebc27c5a76170' linked to '.system_keyring'
```

The line for the certificate valid from 2027-01-13 to 2032-01-13 ends with `9235c13576ad2fd2ae6d3b939c981b0a53fff84b`.

To see which KernelCare keys the running kernel trusts, and what to do if one is missing, run as root (KernelCare Agent 3.12-1 or later):

```bash
$ /usr/share/kcare/secure_boot/setup_kcare_certs.sh --info
```

After successful verification, KernelCare should be able to apply patches as usual on systems with Secure Boot enabled. 

#### KernelCare key change on 2027-01-13

The certificate KernelCare has signed its kernel modules with since 2022 expires on 2027-01-13 at 16:28:50 UTC. A certificate valid from 2027-01-13 to 2032-01-13 replaces it. This section calls them the 2022–2027 key and the 2027–2032 key. KernelCare signs its kernel modules with both keys. Each key works only while it is valid:

* **Before 2027-01-13,** the kernel loads KernelCare modules if it trusts the 2022–2027 key.
* **From 2027-01-13,** the kernel loads them only if it trusts the 2027–2032 key.

Most hosts with Secure Boot enabled need to trust the 2027–2032 key by 2027-01-13. The parts below say what each kind of host needs.

| | 2022–2027 key | 2027–2032 key |
|-|-|-|
| Certificate | [kernelcare_pub.der](https://patches.kernelcare.com/kernelcare_pub.der) | [kernelcare_pub_longterm_2032.der](https://patches.kernelcare.com/kernelcare_pub_longterm_2032.der) |
| Valid | 2022-01-14 to 2027-01-13 | 2027-01-13 to 2032-01-13 |
| Serial number | `98343425306d74a6` | `02` |
| Subject key identifier | `12ff0613c0f80cfba3b2f8eba71ebc27c5a76170` | `9235c13576ad2fd2ae6d3b939c981b0a53fff84b` |

##### Hosts that need no change

* **Secure Boot is disabled.**
* **The host runs an AlmaLinux 8 or 9 kernel.** AlmaLinux signs KernelCare modules for these kernels with its own key, which the kernels already trust. `setup_kcare_certs.sh --info` shows:

  ```text
  What to do: nothing. The running kernel trusts the AlmaLinux key, which signs kcare.ko for AlmaLinux kernels.  The KernelCare certificates are not needed.
  ```

##### Hosts with an AlmaLinux 10 kernel

**A host with an AlmaLinux 10 kernel needs only the latest patches.** New KernelCare patchsets for AlmaLinux 10 are signed with the AlmaLinux key too. To replace the modules the host downloaded before, run as root:

```bash
$ kcarectl --update
```

##### Other hosts with Secure Boot enabled

**On every other host with Secure Boot enabled, `setup_kcare_certs.sh --info` says what to do.**

1. Update the KernelCare Agent to version 3.12-1 or later.

2. Run as root:

```bash
$ /usr/share/kcare/secure_boot/setup_kcare_certs.sh --info
```

   `--info` changes nothing. It ends with a **What to do** section for this host: follow it. In `--info` output, `12ff0613` is the 2022–2027 key and `9235c135` is the 2027–2032 key.

   For example, a host set up as in [Automated Setup](#automated-setup-recommended), with shim 16.1, shows this right after the upgrade:

```text
Secure Boot: on
Keys the running kernel trusts: 12ff0613 (expires 2027-01-13)
/var/cache/kcare/patches/K20230130_02-c79432d99b0cd6ef39172579f96022fe0e285704-default/kcare.ko is signed with: 12ff0613 (expires 2027-01-13)
The package ships /usr/share/kcare/secure_boot/shim_certificate.efi with KernelCare keys: 9235c135 (2027-01-13 to 2032-01-13), 12ff0613 (expires 2027-01-13)

shim /boot/efi/EFI/almalinux/shimx64.efi, version 16.1
  /boot/efi/EFI/almalinux/shim_certificate.efi: KernelCare, the one the package ships
    KernelCare keys: 9235c135 (2027-01-13 to 2032-01-13), 12ff0613 (expires 2027-01-13)
  KernelCare keys this shim loads at boot: 12ff0613 (expires 2027-01-13), 9235c135 (2027-01-13 to 2032-01-13)

What to do:
  Reboot, so that the kernel trusts 9235c135 (2027-01-13 to 2032-01-13).
```

The **What to do** section depends on how the host trusts KernelCare modules:

* **Helper binary installed by `setup_kcare_certs.sh`, shim 16.0 or later: reboot before 2027-01-13.** This is the host set up as in [Automated Setup](#automated-setup-recommended). The package upgrade has already replaced the helper binary next to shim with one that carries both keys, and printed:

  ```text
  Found KernelCare certificates at /boot/efi/EFI/almalinux/shim_certificate.efi, updating...
  Done! Please reboot for the changes to take effect.
  ```

  `--info` shows:

  ```text
  What to do:
    Reboot, so that the kernel trusts 9235c135 (2027-01-13 to 2032-01-13).
  ```

  The reboot does not need to happen right away. Until 2027-01-13, the kernel keeps loading KernelCare modules with the 2022–2027 key, so any planned reboot before that date is enough. After the reboot, `--info` shows `What to do: nothing.`

* **Helper binary installed by `setup_kcare_certs.sh`, shim older than 16.0: update shim, or wait for 2027-01-13.** Shim older than 16.0 loads only the first certificate of the helper binary. In the new helper binary, the first certificate is the 2027–2032 key, which is valid only from 2027-01-13. Before that date, a kernel that trusts only that key loads no KernelCare modules. So the package upgrade leaves the old helper binary in place and prints a warning:

  ```text
  WARNING: /boot/efi/EFI/almalinux/shimx64.efi is shim 15.8, which loads only the first KernelCare certificate, the key for modules from 2027-01-13.
    The KernelCare certificates at /boot/efi/EFI/almalinux/shim_certificate.efi were not updated.
    On or after 2027-01-13, run as root:
      kcarectl --update
      /usr/share/kcare/secure_boot/setup_kcare_certs.sh --force
    and reboot.  Or update shim to 16.0 or later and run: /usr/share/kcare/secure_boot/setup_kcare_certs.sh
  ```

  `--info` shows:

  ```text
  What to do:
    Nothing before 2027-01-13.  On or after it, run: kcarectl --update, then /usr/share/kcare/secure_boot/setup_kcare_certs.sh --force, and reboot.
    Or update shim to 16.0 or later, then run /usr/share/kcare/secure_boot/setup_kcare_certs.sh, and reboot.
  ```

  Do one of the following:

  * **Update shim** to 16.0 or later from your distribution. Then run as root:

    ```bash
    $ /usr/share/kcare/secure_boot/setup_kcare_certs.sh
    ```

    Then reboot, at any time before 2027-01-13. Until the reboot, the kernel keeps loading KernelCare modules with the 2022–2027 key.

  * **Wait for 2027-01-13.** On or after that date, run as root:

    ```bash
    $ kcarectl --update
    $ /usr/share/kcare/secure_boot/setup_kcare_certs.sh --force
    ```

    Then reboot as soon as you can. From 2027-01-13 until the reboot, the kernel loads no new KernelCare modules.

  On such a host, do not run `setup_kcare_certs.sh --force` before 2027-01-13: until then, the 2027–2032 key is not valid yet. `kcarectl --update` downloads the latest KernelCare modules, which are signed with both keys. A module the host downloaded before KernelCare began signing with both keys may be signed with the 2022–2027 key only. After the reboot, the kernel does not trust that key.

* **Certificate enrolled with `mokutil` (MOK): add the 2027–2032 key.** This is the host set up as in [Manual Setup](#manual-setup). With shim 15.8, for example, `--info` shows:

  ```text
  What to do:
    Install the KernelCare certificates: run /usr/share/kcare/secure_boot/setup_kcare_certs.sh --force, and reboot.
    This shim loads only 9235c135 (2027-01-13 to 2032-01-13) from them, which signs KernelCare modules from 2027-01-13.
  ```

  Do one of the following:

  * **Install the helper binary,** as `--info` says. The reboot can wait until any time before 2027-01-13: until then, the MOK keeps the kernel trusting the 2022–2027 key.
  * **Enroll the 2027–2032 certificate as a MOK too.** Repeat the steps of [Manual Setup](#manual-setup) with `kernelcare_pub_longterm_2032.der`: import it with `mokutil --import`, reboot, and confirm the enrollment in the MOK manager. The reboot can wait until any time before 2027-01-13, when someone can confirm the enrollment at the console. Keep the 2022–2027 certificate enrolled. After that, `--info` adds:

    ```text
      Not needed if 9235c135 (2027-01-13 to 2032-01-13) is enrolled as a MOK.
    ```

* **No KernelCare certificate yet: set them up.** Follow [Automated Setup](#automated-setup-recommended) or [Manual Setup](#manual-setup).

#### Live patching and FIPS compliance

The FIPS-140 certification of a Linux kernel validates that the cryptography contained within a Linux kernel complies with the US government FIPS-140 data protection standard. Meaning that algorithms like AES, the random generator and other cryptographic aspects of the kernel are implemented as the standard defines.

At the same time the certification is a lengthy process --a typical validation can take almost a year-- and for that reason only some of each vendor's kernels are validated. That is because vendors release new kernels with security and feature updates on a regular cadence some as often as weekly, irrespective of their FIPS validation status. This means users of FIPS validated kernels need to choose between: (a) strict compliance by staying on the same kernel without updating until the next validated kernel is available and (b) reducing their security risk by installing new kernels with security updates even if they are not validated. The same story applies to the vendor's live patching solutions.

With KernelCare it is possible to live patch FIPS-140 validated Linux kernels, for example at the Red Hat Enterprise Linux operating system. The live patches applied to these kernels, in this example, consist of the same RHEL kernel patches but are limited to the ones addressing security vulnerabilities. That way, a live patched kernel contains the same security fixes as a vendor update without any feature or bug-fix updates, e.g. updates that may change the cryptographic subsystem for performance or other non-security related reasons.

**In this way, security-conscious users of FIPS-validated Linux kernels that today apply their vendor's security patches can rely on KernelCare live patching the same way they do with their vendor's security updates**. Furthermore, KernelCare live patching applies the minimum possible updates to the validated kernel by explicitly excluding any non-security updates.

#### Firewall and Proxy Settings

##### Patching servers through firewall

As long as your servers have access to the Internet, even behind NAT - you will be able to use KernelCare patch server without any problems.

Generally, KernelCare requires connection to only two servers to work:

```text
cln.cloudlinux.com
patches.kernelcare.com
```

An additional address is used for KernelCare agent installation/update:

```text
repo.cloudlinux.com
```

![Diagram: servers connect through a firewall to the KernelCare patch server](/images/patchingthroughfirewall.png)

##### Patching servers through proxy

If your servers don't have direct Internet access but can gain access to the Internet using proxy, the configuration is not that different. KernelCare can pick up standard environment variables for a proxy.

Make sure you have environment settings for proxy setup, and everything else will be the same as if servers were directly connected to the Internet:

```text
# export http_proxy=http://proxy.domain.com:port
# export https_proxy=http://proxy.domain.com:port
```

:::tip Note
Settings defined by `export` are case-insensitive, so the example above could be as follows for certain software:
:::

```text
# export HTTP_PROXY=http://proxy.domain.com:port
# export HTTPS_PROXY=http://proxy.domain.com:port
```

You can define these settings in the KernelCare config `/etc/sysconfig/kcare/kcare.conf`, for example:

```text
$ cat /etc/sysconfig/kcare/kcare.conf

AUTO_UPDATE=True
HTTPS_PROXY=http://myproxy.com:59794
```

If you define these settings in the config, you don't need to export them each `kcarectl` launch and don't need to edit cron jobs.

All `kcarectl` launches will be aware of proxy settings from the config. In this case, you need to set proxy settings only once.

![Diagram: servers connect through a proxy and a firewall to the KernelCare patch server](/images/patchingthroughproxy.png)

#### KernelCare on AWS - Deployment User Guide

##### Introductory Material

The Linux kernel is the most important piece of software on your server, as a security flaw in it can expose all of your services and customer data. KernelCare is a technology that allows you to keep the Linux kernel safe at all times, automatically, without ever having to stop the server and rebooting it causing downtime and inconvenient scheduling of maintenance windows. This improves availability, security, stability, operational costs, and customer satisfaction. It works with almost all mainstream distributions of Linux. It is simple, fast, and very easy to deploy while being able to handle very complex patches and customized kernels if you need them.

##### Prerequisites and Requirements

KernelCare can be installed on any x86_64 compatible server or VM running one of the following distributions:

* Amazon Linux 1, 2
* CentOS 6, 7, Xen4CentOS, CentOS-Plus, ElRepo
* CloudLinux 6, 7
* Debian 7, 8, 9, 8-backports
* Oracle Linux 6, 7
* ProxmoxVE 3,4,5
* RedHat EL 6, 7
* Ubuntu 14.04, 16.04, 18.04
* Virtuozzo 6

The exact list of compatible kernels can be found at the following link: [https://patches.kernelcare.com/](https://patches.kernelcare.com/)

Standard OS kernels are required in most cases unless the custom kernel is supported.

The software can be installed on a running server and doesn't require a reboot.

Basic Linux skills are sufficient to deploy KernelCare on AWS. Simple deployments involve just an EC2 instance. KernelCare is available using the BYOL model. You need to register in our [customer portal](https://cln.cloudlinux.com) to get a trial license. Once you get the trial license, you need to register your running EC2 instance with the activation key.

##### Architectural Design

As long as your servers have access to the Internet, even behind NAT - you will be able to use KernelCare without any problems.

Generally, KernelCare requires connection to only two servers to work:

```text
cln.cloudlinux.com
patches.kernelcare.com
```

![Diagram: an EC2 instance with KernelCare in AWS Cloud connects over HTTPS/TLS (TCP 443) to patches.kernelcare.com for binary patch updates and to cln.cloudlinux.com for registration and statistics](/images/AWS_arch2.png)

If your servers don't have direct Internet access but can gain access to the Internet using a proxy, the configuration is not that different. KernelCare can pick up standard environment variables for proxies.

![Diagram: an EC2 instance with KernelCare in AWS Cloud connects through a proxy over HTTPS/TLS (TCP 443) to patches.kernelcare.com for binary patch updates and to cln.cloudlinux.com for registration and statistics](/images/AWS_proxy_arch2.png)

Make sure you have environment settings for your proxy setup, and everything else will be the same as if the servers were directly connected to the Internet:

```text
# export http_proxy=http://proxy.domain.com:port
# export https_proxy=http://proxy.domain.com:port
```

##### Security

The only thing you need to be able to install/control your KernelCare deployment is SSH access (root credentials, key-based authentication/sudo or similar mechanisms are preferred).

##### Costs

KernelCare is billed as a subscription service, for volume pricing please contact [sales@cloudlinux.com](mailto:sales@cloudlinux.com)

##### Sizing

KernelCare agent has a tiny RAM footprint - binary patches usually require less than 1 MB.

##### Deployment Guidance

To install KernelCare, run:

```text
# curl -s -L https://kernelcare.com/installer | bash
```

or:

```text
# wget -qq -O - https://kernelcare.com/installer | bash
```

If you are using IP-based license, nothing else required to be done. If you are using key-based license, run:

```text
# kcarectl --register <KEY>
```

Where `KEY` is the registration key code string provided when you signed up for a trial or pruchased the product.

You can easily automate KernelCare deployment with Ansible, Puppet, Chef or other orchestration tools. Here are the steps that may be automated:

1. Distribute KernelCare agent package (optional - required only for servers with no access to the Internet) and a KernelCare agent configuration file (`/etc/sysconfig/kcare/kcare.conf`);
2. Set required environmental variables (optional);
3. Install KernelCare agent from either locally available package or central KernelCare download location;
4. Register KernelCare with either license key or IP-based license.

##### Health Check

Systems protected by KernelCare can be monitored by means of CloudLinux Network (CLN) portal available at [https://cln.cloudlinux.com](https://cln.cloudlinux.com). Registered KernelCare installations are grouped by license keys. Kernels that are marked with the exclamation sign in <span style="color:#C2410C">amber</span> do not have the latest patches installed.

![CLN Activation Key Details page listing registered servers, with an amber exclamation mark next to kernels that lack the latest patches](/images/KC-Ent-monit.png)

In either case, you can check whether the latest available patch has been applied by running the following command on a system protected by KernelCare:

```text
# kcarectl --check
```

##### Backup and Recovery

There is no reason to backup KernelCare. KernelCare doesn't store any data. You can always re-install and re-register KernelCare. To backup the configuration file of KernelCare if you have modified it, backup the `/etc/sysconfig/kcare/` folder.

##### Routine Maintenance

KernelCare is packaged in RPM/DEB packages (depending on Linux distribution) and will update any time system packages are updated. No additional maintenance is needed.

##### Emergency Maintenance

If one of your instances degraded, once you start another instance based on EBS or snapshot - KernelCare will continue working as before, no additional work is needed.
If you set up a new server instead, re-register KernelCare on the new server.
If you decide to uninstall patches, run the command:

```text
# kcarectl --unload
```

Or to completely remove the kernelcare package run one of the following commands:

* on RPM-based systems:

```text
# yum remove kernelcare
```

* or on DEB-based systems:

```text
# apt-get remove kernelcare
```

#### Patch Feed Advanced Options

##### Test and Delayed Feeds

The KernelCare Patch Server has several patch feeds available in addition to the standard (production) feed:

* **Test feed** - the newest patches (test builds) that have not undergone the complete testing process. Test feed makes it possible to start testing new patches earlier.
* **Delayed feeds** - instructs KernelCare to skip loading patches that were released within the last 12/24/48 hours.

The alternate feed option is enabled by setting `PREFIX` variable in `/etc/sysconfig/kcare/kcare.conf` to one of `test`/`12h`/`24h`/`48h`.

##### Feed Management With Sticky Patch Feature

The best way to handle QA and Production environments is to use Sticky tag feature of KernelCare license keys issued from CloudLinux Network (CLN) portal. To use this tag, go to CLN portal -> KernelCare tab -> click on the target key -> Edit Key Info window.

![CLN KernelCare Activation Keys page with an arrow pointing to the key to open](/images/KC-Ent-list.png)

![CLN Activation Key Details page with an arrow pointing to Edit Key](/images/KC-Ent-edit.png)

You should provide a separate key for each environment and set them to a particular sticky tag which is actually the date to which all the servers in an environment have to be patched.

![Edit activation key dialog with an arrow pointing to the Sticky tag date field](/images/KC-Ent-sticky.png)

The date in the Sticky tag field can be any date from May 28, 2018 up to one day before today. To use the Sticky tag feature on the servers to be patched, run:

```text
$ kcarectl --set-sticky-patch=KEY
```

Alternatively, you can do the same by adding `STICKY_PATCH=KEY` to the `/etc/sysconfig/kcare/kcare.conf` file.

:::tip Warning
**Do Not** replace the `KEY` word with the actual KernelCare license key used to register the server, you should just use the word `KEY`
:::

When the Sticky tag feature is enabled for particular servers, all such servers will get patches only released before the date specified in the Sticky tag field. This way, you can add new patches to all the servers in an environment (i.e. registered with the same KernelCare license key) by updating only a single field in the CLN portal.

##### Support

We offer unlimited, 24x7x365 support. Submit a direct support request using [this form](https://support.tuxcare.com/hc/requests/new).

* We answer all support questions within one business day and most within a couple of hours. To expedite the support, run the following command on your server (as root):

```text
# kcarectl --doctor
```

Then paste the generated key into the support request.

##### Support Costs

Your KernelCare subscription includes free 24/7 support.

##### Reference Materials

* KernelCare website: [https://tuxcare.com/enterprise-live-patching-services/kernelcare-enterprise/](https://tuxcare.com/enterprise-live-patching-services/kernelcare-enterprise/)
* KernelCare Patch Server: [https://patches.kernelcare.com](https://patches.kernelcare.com)
* CloudLinux Network - CLN (Billing Portal): [https://cln.cloudlinux.com](https://cln.cloudlinux.com)
* CloudLinux 24/7 online support system: [https://tuxcare.zendesk.com](https://tuxcare.zendesk.com)

##### Localization

KernelCare is available in the English language only.

#### Reseller Partner UI

Once you have got the reseller partner access, in the IP Reseller Partner UI you can view and manage IP licenses, billing options and profile details. Here you can track your balance, license count and license prices as well as using an IP address search to find customers. You can find more information on the [KernelCare pricing page](https://www.kernelcare.com/pricing/).

##### Server Section

As soon as you have added funds (See **Billing Info/Add Funds** below) to your account you can immediately add new licenses for clients. To add an IP KernelCare license:

1. Enter IP address in the **Add IP License** field, choose a license type in the pull-down menu (KernelCare) and click **Add license**.

![IP Reseller Partner UI with license prices, balance, the Add IP License field and license type selector](/images/reseller001.jpg)

2. To delete a license click **Delete** in front of the needed IP address.

3. To add a KernelCare Key license go to the **KernelCare Keys** tab, enter the number of servers allowed for the license in **Max Servers**, add a description if needed and click **Add**. The key will be generated and appear in the list below.

In the **Operations List** you are able to edit or delete the key.

![KernelCare Keys tab with the Add Key form and a key list with Operations buttons](/images/reseller007_zoom96.png)

##### Billing Info/Add Funds

To add funds:

1. Click **Add Funds** near your balance or go to **Billing Info/Add Funds** on the top of the starting page of your account.

2. Click **Add** to add credit card details, then enter funds amount and click **TopUp** or **Process to Checkout** to pay via PayPal.

![Billing page with Billing Info, Add Funds via Credit Card and Add Funds via PayPal sections](/images/reseller002.jpg)

While adding credit card details, you can also choose the **Auto add funds** option - the funds amount you choose in the pull down menu will be automatically added when your balance is below $100.

If you choose **Auto repay**, your card will be automatically charged when your balance becomes negative. The minimum charge is $20 (e.g. for a balance of -$15 you will be charged at $20, for a balance of -$134.2 you will be charged at $134.2).

![Edit Credit Card form with Auto add funds, Auto repay and Do not add funds automatically options](/images/reseller003.jpg)

:::tip Note
If your balance is shown as negative, it means that you have to deposit more funds.
:::

##### API Section

CloudLinux and KernelCare IP license adding and removing is compatible with different hosting and domain management and billing systems and platforms. You can find comprehensive information on all possible CloudLinux modules and plug-ins APIs in API Section.

![CloudLinux partner API page with links to REST and XMLRPC API documentation and WHMCS and Blesta plugins](/images/reseller004.jpg)

##### Profile

You can edit your profile information by clicking on **Profile** section. Edit the necessary info and click **Update Account**.

![Edit your CloudLinux profile form with login, billing contact and company information](/images/reseller5.jpg)
![Contact information form with the Update Account button](/images/reseller006.jpg)

#### How To

##### How to disable HyperThreading (SMT) without reboot: KernelCare case

This article explains how to disable or enable SMT (Simultaneous multithreading) without rebooting using KernelCare, to help mitigate the recent MDS/Zombieload vulnerability.

Disabling CPU simultaneous multithreading (SMT) is one of the mitigations needed to counter the recent MDS vulnerability (also known as ‘Zombieload'). There is a performance impact that depends on the configuration of the hosting platform and its workload patterns. You should also consider the impact of other mitigation strategies, such as assigning dedicated cores to guests (e.g. VMs).

You can control and get the status of SMT with the kernel's `sysfs` interface. There are two files, both in the `/sys/devices/system/cpu/smt` directory:

* `control`
* `active`

If you cannot find the `/sys/devices/system/cpu/smt` directory, this means your running kernel does not support SMT. In this case, you need to apply KernelCare patches so the SMT controls become available to your system. Use the `kcarectrl` command:

```text
# kcarectl --update

Kernel is safe
```

```text
# ls -l /sys/devices/system/cpu/smt

-r--r--r-- 1 root root 4096 May 17 13:06 active
-rw-r--r-- 1 root root 4096 May 17 13:06 control
```

As soon as you have these files in place, it is possible to proceed with disabling SMT.

<div style="max-width:560px"><iframe style="width:100%;height:auto;aspect-ratio:16/9;vertical-align:top" width="560" height="315" title="Video: How to disable the CPU simultaneous multithreading (SMT) without reboot" src="https://www.youtube.com/embed/RUGCvEO1hAE" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

Watch on YouTube: [How to disable the CPU simultaneous multithreading (SMT) without reboot](https://www.youtube.com/watch?v=RUGCvEO1hAE)

##### SMT Control

`/sys/devices/system/cpu/smt/control`

This file lets you enable or disable SMT, and shows its state. There are three values:

1. `on`: The CPU supports SMT and it is enabled. All logical CPUs can be taken offline or online without restriction.
2. `off`: The CPU supports SMT but it is disabled. Only so-called primary SMT threads can be taken offline/online without restriction. Attempts to put a non-primary sibling thread online will be rejected.
3. `notsupported`: The CPU does not support SMT. You will not be able to write to the control file.

##### SMT Status

`/sys/devices/system/cpu/smt/active`

The contents of this file show the status of SMT (e.g. if two or more sibling threads are active on the same physical core the contents of this file is 1, if not: 0).

Here are some commands to control SMT support (root permissions are required):

##### Check the SMT state

```text
$ cat /sys/devices/system/cpu/smt/active
```

##### Enable SMT

```text
# echo on > /sys/devices/system/cpu/smt/control
```

##### Disable SMT

```text
# echo off > /sys/devices/system/cpu/smt/control
```

Disabling SMT, [updating microcode](/live-patching-services/#how-to-update-microcode-without-reboot-with-vendor-provided-package), and applying KernelCare patches will protect your systems against the ZombieLoad vulnerability. Note, only the latter action is applicable to virtual systems (e.g. VMs, VPS and other cloud instance types).

##### How to update Microcode without reboot with vendor-provided package

This article shows how to update the microcode of Intel CPUs running Linux.

:::warning Warning
To avoid possible issues with Microcode updating, enable SMT before the update.
:::

::: tip Note
This article is subject to change and will be updated with instructions for other distributions.
:::

::: tip Notes

* These steps must be done as root.
* The examples shown are for Debian.
* If you have doubts your systems are fully protected against CPU- and kernel-related vulnerabilities, please [get in touch with us](mailto:sales@cloudlinux.com).
:::

##### Updating microcode on Ubuntu and Debian

1. Find the microcode package download link for your platform

    * Ubuntu: [https://usn.ubuntu.com/3977-1/](https://usn.ubuntu.com/3977-1/)
    * Debian: [https://packages.debian.org/search?keywords=intel-microcode](https://packages.debian.org/search?keywords=intel-microcode)

2. Download the package

:::tip Note
Example shown for Debian 9
:::

```text
$ cd <a temporary directory, e.g. /tmp>
$ mkdir firmware
$ cd firmware
$ wget http://security.debian.org/debian-security/pool/updates/non-free/i/intel-microcode/intel-microcode_3.20190514.1~deb9u1_amd64.deb
```

3. Check the downloaded package

```text
$ md5sum intel-microcode_3.20190514.1~deb9u1_amd64.deb

c7bc9728634137453e0f4821fb6bb436  intel-microcode_3.20190514.1~deb9u1_amd64.deb
```

A list of checksums is on [the Debian packages download page](https://packages.debian.org/stretch/amd64/intel-microcode/download).

4. Unpack the package

```text
$ dpkg -x intel-microcode_3.20190514.1~deb9u1_amd64.deb
```

5. Check the unpacked files

```text
$ ls -l

total 1896
drwxr-xr-x 5 root root   53 May 15 04:18 etc
-rw-r--r-- 1 root root 1940140 May 17 11:42 intel-microcode_3.20190514.1~deb9u1_amd64.deb
drwxr-xr-x 3 root root   22 May 15 04:18 lib
drwxr-xr-x 3 root root   19 May 15 04:18 usr
```

6. Create a backup of existing microcode:

```text
# test -d /lib/firmware/intel-ucode/ && mv /lib/firmware/intel-ucode/ /lib/firmware/intel-ucode.backup
```

7. Copy the new microcode and check it

```text
# cp -r lib/firmware/intel-ucode/ /lib/firmware/
# ls -l /lib/firmware/ | grep intel-ucode

drwxr-xr-x  2 root root 4096 May 17 11:47 intel-ucode
drwxr-xr-x  2 root root 4096 May 16 20:54 intel-ucode.backup
```

8. Check the current microcode version

```text
# dmesg | grep microcode

[ 2.254717] microcode: sig=0x306a9, pf=0x10, revision=0x12
[ 2.254820] microcode: Microcode Update Driver: v2.01 <tigran@aivazian.fsnet.co.uk>, Peter Oruba
```

9. (Optional) Double check the current microcode versions (revisions per core)

```text
$ grep microcode /proc/cpuinfo

microcode : 0x12
microcode : 0x12
microcode : 0x12
microcode : 0x12
```

10. Check the microcode reload file exists

```text
$ ls -l /sys/devices/system/cpu/microcode/reload

--w------- 1 root root 4096 May 17 11:54 /sys/devices/system/cpu/microcode/reload
```

11. Force the kernel to load the new microcode

```text
# echo 1 > /sys/devices/system/cpu/microcode/reload
```

12. Check the new microcode

```text
# dmesg | grep microcode

[ 2.254717] microcode: sig=0x306a9, pf=0x10, revision=0x12
[ 2.254820] microcode: Microcode Update Driver: v2.01 <tigran@aivazian.fsnet.co.uk>, Peter Oruba
[ 1483.494573] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
[ 1483.495985] microcode: updated to revision 0x21, date = 2019-02-13
[ 1483.496012] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
[ 1483.496698] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
[ 1483.497391] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
```

13. (Optional) Double check the new microcode version (revisions per core)

```text
$ grep microcode /proc/cpuinfo

microcode : 0x21
microcode : 0x21
microcode : 0x21
microcode : 0x21
```

##### Updating Microcode on Red Hat and CentOS

For RHEL-based distributions, you can use the `microcode_ctl utility` to update microcode.

1. Get the latest microcode by updating the `microcode_ctl` package

```text
# yum update microcode_ctl
```

2. Create a force file

Create a `force-late-intel-06-4f-01` inside the firmware directory.

```text
# touch /lib/firmware/`uname -r`/force-late-intel-06-4f-01
```

3. Run the microcode update

```text
# /usr/libexec/microcode_ctl/update_ucode
```

4. Force the kernel to load the new microcode

```text
# echo 1 > /sys/devices/system/cpu/microcode/reload
```

5. Check the new microcode

```text
# dmesg | grep microcode

[ 2.254717] microcode: sig=0x306a9, pf=0x10, revision=0x12
[ 2.254820] microcode: Microcode Update Driver: v2.01 <tigran@aivazian.fsnet.co.uk>, Peter Oruba
[ 1483.494573] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
[ 1483.495985] microcode: updated to revision 0x21, date = 2019-02-13
[ 1483.496012] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
[ 1483.496698] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
[ 1483.497391] platform microcode: firmware: direct-loading firmware intel-ucode/06-3a-09
```

6. (Optional) Double check the new microcode version (revisions per core)

```text
$ grep microcode /proc/cpuinfo

microcode : 0x21
microcode : 0x21
microcode : 0x21
microcode : 0x21
```

##### Updating Microcode on CentOS 6

1. Get the latest microcode by updating the `microcode_ctl` package

```text
# yum update microcode_ctl
```

2. If `yum update microcode_ctl` outputs the following:

```text
Package(s) microcode_ctl available, but not installed.
No Packages marked for Update
```

you need to install the package manually.

3. To install `microcode_ctl` package, run the command:

```text
# yum install microcode_ctl
```

The command should output:

```text
Installed:
  microcode_ctl.x86_64 2:1.17-33.11.el6_10

Complete!
```

4. Check CPU microcode version:

```text
$ grep microcode /proc/cpuinfo

microcode       : 9
microcode       : 9
microcode       : 9
microcode       : 9
```

5. Try to update microcode

```text
# microcode_ctl -u
```

If you see the output:

```text
microcode_ctl: writing microcode (length: 2370560)
microcode_ctl: cannot open /dev/cpu/microcode for writing errno=2 (No such file or directory)
```

You need to load driver microcode.

6. Load driver microcode

```text
# modprobe microcode
```

7. Try to update microcode again:

```text
# microcode_ctl -u
```

If you see the output:

```text
microcode_ctl: writing microcode (length: 2370560)
microcode_ctl: microcode successfully written to /dev/cpu/microcode
```

then the update is successful.

8. Check version:

```text
$ grep microcode /proc/cpuinfo

microcode       : 17
microcode       : 17
microcode       : 17
microcode       : 17
```

<div style="max-width:560px"><iframe style="width:100%;height:auto;aspect-ratio:16/9;vertical-align:top" width="560" height="315" title="Video: How to update microcode without reboot with vendor-provided package" src="https://www.youtube.com/embed/EydWy-b9uns" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

Watch on YouTube: [How to update microcode without reboot with vendor-provided package](https://www.youtube.com/watch?v=EydWy-b9uns)

#### Plesk related

##### How to get a KernelCare activation key from the extended Plesk license

Often our clients purchase KernelCare licenses through Plesk/Odin and in such cases, they get a universal key which includes the KernelCare license and other additional keys for Plesk plugins. Such a key has the following syntax - `A00B00-0CDE00-F0G000-HIGK00-LM0N00`, and initially, it is installed through Plesk automatically and the license gets activated successfully.

However, if it is required to re-register the agent for some reason or simply get the KernelCare activation key separately, it would be impossible to apply the above-mentioned one - we would need to deal with the KernelCare service separately.

To get the KernelCare activation key from the extended Plesk license key, you will need to proceed with the following.

1. Navigate to *Tools & Settings -> Plesk -> License Management -> Additional License Keys*

  ![Plesk Tools & Settings page with License Management highlighted under Plesk](/images/LicenseManagement.png)

  ![Plesk License Management page with the Additional License Keys tab highlighted](/images/AdditionalLicenseKeys.png)

2. Click *Download key* next to the KernelCare license listed on the page and open the file downloaded in some text editor

3. Find the following abstract:

  ```text
  <!--Key body-->
  <aps-3:key-body core:encoding="base64" core:type="binary">YOUR_BASE64_ENCODED_LICENSE_KEY==</aps-3:key-body>
  <!--Information about additional key-->
  ```

4. This is your base64-encoded key, and it should be decoded using a CLI utility or an online base64 decoder into UTF-8, e.g. [https://www.base64decode.org](https://www.base64decode.org).
The new license key should have the following format: `xxxxxxxxxxxxxxxx`. It will contain lower and upper case letters and numbers.

5. Use the new key decoded to activate the service:

  ```text
  # kcarectl --register DECODED_KEY_HERE
  ```

That's it!

### LibCare

LibCare enables security patching of critical userspace shared libraries in-memory without restarting or disrupting the applications using them. It provides security updates for the OpenSSL and glibc libraries on many operating systems including CentOS, AlmaLinux, Oracle Linux, Debian, and Ubuntu.

#### Library Patching Lifetime

Each individual OpenSSL and glibc library covered by LibCare receives live patches for the same time period as the operating system (including the extended lifecycle support phase). LibCare tracks all releases of OpenSSL and glibc linked in memory at any given time and patches them forward.

#### Supported Architectures

LibCare is available only for x86-64 (Intel and AMD) architecture.

#### Installation and upgrade

Userspace processes patching feature is available in the KernelCare package.

#### Usage

To apply the available patches to all userspace processes, run the following command:

```text
# kcarectl --lib-update
```

To gather information about what processes were patched, run the following command:

```text
# kcarectl --lib-info
```

To gather information about applied patches, run the following command:

```text
# kcarectl --lib-patch-info
```

To unpatch all processes, run the following command:

```text
# kcarectl --lib-unload
```

##### Blacklisting

Applying a live patch may clash with software such as anti-viruses that detect or prevent memory updates. While the majority of software is compatible with live patching, for the software that may misbehave, LibCare comes with a default blacklist. The blacklist is located in the /var/lib/libcare/blacklist and contains the list of known applications that may misbehave when live patched. You can override those values by creating the file `/var/cache/kcare/userspace/blacklist`.

The format of the file is as follows. Patterns should be specified line by line prefixed with pattern type and a colon. Comments start with a hash (#). For example:

```text
 # Symantec Antivirus
 path: /opt/Symantec/*
 filename:symcfgd
 filename:rtvscand
 filename:smcd
```

Specifying `path` means that the whole path to binary will be taken into account, while using `filename` allows you to blacklist a process irrespective of the full path to the binary.

Wildcards are also supported:

```text
 filename:docker*
 path:/usr/libexec/docker/docker-*
```

Also POSIX regular expressions could be used as follows:

```text
 regex:/usr/bin/[[:alnum:]]+
```

##### Auto update

Userspace patching cron job is disabled by default. To enable it, run the following command:

```text
# libcare-cron init
```

#### Usage in containers

LibCare supports containers natively, including docker, LXC and other containerization technologies. When run on the host it operates on all processes that are running, including processes present in containers. At the same time there are two ways to use LibCare with containers and each has its own advantages and disadvantages. Let's go through them.

##### Disposable container servers

Disposable container servers are services that are run within a container for a limited time and are refreshed periodically, e.g. daily to get the latest security updates. The recommended way to run LibCare with disposable containers is by installing `kernelcare` on the host, and it will automatically patch all processes libraries in the containers.

##### Persistent container servers

Persistent container servers are services that are run in containers the same way as a traditional physical server, i.e. the LXC approach. Although LibCare can run the same way as with disposable containers, it is also possible to install `kernelcare` within each container and that will enable live patching of the processes of each container individually. That approach enables accurate patching information within each containerized server that can be used by the available vulnerability scanner. When using this approach userspace patching must be disabled on the host using `kcarectl --disable-libcare`.

#### Troubleshooting

##### Auditd logs

The LibCare tools heavily use the `ptrace` syscall, and if `auditd` is configured to trace it's calls there will be a lot of records in the logs. There is a rule that is provided by the kernelcare package and is located at `/etc/audit/rules.d/kernelcare.rules` that will exclude the kernelcare processes from auditd.

**Note**: no such rule is provided for EL6 due to old `autditd` restrictions. There is a command that will add such a rule at runtime:

```text
# auditctl -l | grep kcare | cut -d' ' -f2- | xargs -t -L1 -r auditctl -d && pgrep libcare-server | \
    xargs -t -n1 -i auditctl -A exit,never -F arch=b64 -S ptrace -F pid="{}" -k kcarever | \
    xargs -t -n1 -i auditctl -A exit,never -F arch=b64 -S ptrace -F pid="{}" -k kcare
```

It removes all currently enabled KernelCare rules and adds a new one by LibCare's process ID.

#### Unpatched Library Detector (UChecker)

##### Description

UChecker is a scanner that checks network Linux servers and detects out-of-date libraries both on disk and in memory. KernelCare's open-source scanner will find false negatives by correctly reporting vulnerable libraries running in memory that could be reported as updated by other scanners.

The UChecker (originated from "userspace checker") works with all modern Linux Distributions, it is free and open-source, distributed under the GNU General Public License.

##### How UChecker works

This activity diagram shows how UChecker works:

![UChecker activity diagram: get the latest BuildIDs from KernelCare, then for each running process and each linked shared library, parse the ELF (from disk, or from mapped memory if the library was replaced or deleted), read its BuildID and report whether the library is up to date](/images/uchecker.jpg)

##### UChecker Usage

To scan your systems, run the following command:

```text
$ curl -s -L https://kernelcare.com/uchecker | sudo python
```

You will receive the following output:

```text
[*] Process httpd[15516] linked to the `libc-2.17.so` that is not up to date.

You may want to update libraries above and restart corresponding processes.

KernelCare+ allows to resolve such issues with no process downtime. To find
out more, please, visit https://lp.kernelcare.com/kernelcare-early-access?
```

The following information is available in the output:

* Process ID
* Process Name

##### UChecker Troubleshooting

To see verbose output, you can choose a logging level: `ERROR`, `WARNING`, `INFO`, and `DEBUG`.

For example:

```text
$ curl -s -L https://kernelcare.com/uchecker | sudo LOGLEVEL=debug python
```

To learn more, visit the [UChecker Github page](https://github.com/cloudlinux/kcare-uchecker).

### Vulnerability Scanner Integration with KernelCare

This document is made for developers of vulnerability scanners to correctly report live patched vulnerabilities as delivered by KernelCare. There are several approaches that vendors might take to identify vulnerabilities patched by KernelCare correctly.

#### Easiest: Identifying correctly the effective kernel

KernelCare provides "effective kernel" information in

```text
/proc/kcare/effective_version
```

Security scanners can check if the file is present, and if it is, use it instead of /proc/version to identify the kernel. This will provide an effective kernel version from a security standpoint.

Alternatively, the command `/usr/bin/kcarectl --uname` can be run instead of the `uname` command to detect effective kernel version

### Comprehensive: Using OVAL data

KernelCare comes with OVAL data that provides instructions to the scanner to identify the vulnerabilities addressed by the installed live patches. OVAL data are available for the operating systems supported by KernelCare, including AlmaLinux, Red Hat Enterprise Linux, Oracle Linux, CentOS, Debian, and Ubuntu.

The OVAL data cover all KernelCare products and LibCare.

The OVAL data for KernelCare live patching are available at [patches.kernelcare.com/oval](https://patches.kernelcare.com/oval/).

#### Comprehensive & local: Using the local CVELIST file on each scanned node

KernelCare provides two files listing the vulnerabilities the currently installed live patches address. These files contain a list of CVEs separated by a new line.

The list of vulnerabilities addressed by Kernel live patches is available at:

```text
/proc/kcare/cvelist
```

The list of vulnerabilities addressed by system live patching (LibCare) is available at:

```text
/var/cache/kcare/libcare_cvelist
```

## Related Pages

<RelatedPages>

* ![](/images/box.webp) [ePortal](/eportal/) — KernelCare patch management, on-premises or in the cloud
* ![](/images/bolt.webp) [KernelCare for IOT](/kernelcare-for-iot/) — Live patching for ARM64-based embedded systems

</RelatedPages>
