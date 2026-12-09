## Components: CodeTabs

**Description**:

- Designed to combine code, for example, one-purpose commands for different Linux systems.
- Has a built-in copy button and scroll.
- Uses the same control as TableTabs, and shares the reader's choice with it. See
  **Shared choice** at the end of this page.

**Usage example**:

- Single line

  <CodeTabs :tabs="[
    { title: 'Option-1', content: `CODE` },
    { title: 'Option-2', content: `CODE` }
  ]" />

- Multiple lines

  <CodeTabs :tabs="[
  { title: 'Option-1', content:
  `CODE
  CODE
  CODE` },
  { title: 'Option-2', content:
  `CODE
  CODE
  CODE` }
  ]" />

## Components: TableTabs

**Description**:

- Designed to combine content (version-tables, text informtation, etc).
- The control sits in a tinted band above the content; the content itself is not boxed.
- The control shape is chosen for you: two to four short options become a row of buttons,
  longer or more numerous sets stay a drop-down. Force either with `:buttons="true"` or
  `:dropdown="true"` when the automatic choice reads badly.
- Shares the reader's choice with the blocks around it, CodeTabs included, and remembers it on
  the next page. See **Shared choice** at the end of this page.
- Only the drop-down form writes the chosen option to the URL, so a link to one option can be
  sent to another person. The button form does not, because a page carrying a dozen of them
  used to overwrite the heading anchors.
- A `label` can be added before the control as an option intro-phrase like *Choose version*.

**Tab names**:

- Written in the templates as `#XX_YY_ZZ`; when rendering, `_` becomes a space.
- That is the only substitution, so everything else in the name survives as written: dots and
  hyphens need nothing special (`#react-router_6.3.0` renders as *react-router 6.3.0*,
  `#ASP.NET_Core_Runtime` as *ASP.NET Core Runtime*).
- Use `:labels` when the name on screen has to differ from the template name — it needs a
  literal `_`, or a character a template name cannot carry:
  `<TableTabs :labels="{ com_dotnet: 'com_dotnet' }">`.

**Known issues**: 

- Headings *inside* a selector option loose their linkability so instead better to proived to another person a link to the entire option.

**Usage example**:

<TableTabs label="Choose an extension: " >

  <template #Extension_1>
  
  Any your content.

  </template>

  <template #Extension_2>
  
  Any your content.

  </template>

</TableTabs>

## Components: ELSOSSelector

**Description**:

- Displays an interactive grid of operating system cards for ELS for OS.
- Each card shows an OS icon, name, and a hover arrow.
- Clicking a card navigates to the respective OS documentation page.
- Used on the ELS for OS landing page (`/els-for-os/`).

**Props**: None. The OS list is hardcoded in the component.

**Usage example**:

```markdown
<ELSOSSelector />
```

## Components: ELSPrerequisites

**Description**:

- Styled container for listing prerequisites.
- Uses a slot for content — write plain markdown inside the tags.
- Renders a blue-gradient card with checkmark icons on list items.
- Optional named slot `title` to override the heading (defaults to "Prerequisites").

**Props**: None (slot-based).

**Usage example**:

```markdown
<ELSPrerequisites>

* A valid TuxCare ELS [license key](https://tuxcare.com/extended-lifecycle-support/)
* Root or `sudo` access to the server
* TCP port 443 open to `cln.cloudlinux.com`

</ELSPrerequisites>
```

With a custom title:

```markdown
<ELSPrerequisites>
<template #title>Before you begin</template>

* Requirement one
* Requirement two

</ELSPrerequisites>
```

## Components: ELSSteps

**Description**:

- Semantic wrapper for numbered installation/setup steps.
- Write a standard markdown ordered list (`1.`, `2.`, `3.`) inside the tags.
- Step styling (numbered circles, connector lines) is applied globally via `theme.styl`, so all `<ol>` elements in `.content` pages get the same treatment.
- The component adds spacing and code-block margin adjustments.

**Props**: None (slot-based).

**Usage example**:

```markdown
<ELSSteps>

1. Download the install script


   ```
   wget https://repo.els.tuxcare.com/centos6-els/install-centos6-els-repo.sh
   ```


2. Run with your license key


   ```
   sh install-centos6-els-repo.sh --license-key XXXXXXXX
   ```


3. Verify installation


   ```
   yum info els-define
   ```


</ELSSteps>
```

## Components: WhatsNext

**Description**:

- Reusable card grid for "What's next?" links at the bottom of a page.
- Write a plain markdown unordered list (`*`) inside the tags. Each item follows the pattern: `* EMOJI [Link text](url) — Description`
- The component parses each list item at mount time and restructures it into a clickable card with icon, title, description, and hover arrow.
- Supports custom image icons: `* ![](/images/icon.webp) [Link text](url) — Description`
- The entire card is clickable, not just the link text.
- Optional named slot `title` to override the heading (defaults to "What's next?").

**Props**:

- `versions` (Array, optional): Enables version tabs. When set, list items can be prefixed with `[tag]` to associate them with a specific tab. Items without a tag are shown for all tabs.

**Usage example** (basic):

```markdown
<WhatsNext>

* 🔒 [OVAL security stream](https://security.tuxcare.com/oval/...) — OpenSCAP-compatible vulnerability data
* 📋 [CSAF advisories](https://security.tuxcare.com/csaf/...) — Machine-readable security advisories
* 📚 [All supported OS](/els-for-os/) — See all operating systems covered by ELS

</WhatsNext>
```

**Usage example** (with version tabs):

```markdown
<WhatsNext :versions="['CentOS 8.4', 'CentOS 8.5']">

* [8.4] 🔒 [OVAL security stream](https://security.tuxcare.com/oval/els_os/centos8.4els/oval.xml) — OpenSCAP-compatible vulnerability data
* [8.5] 🔒 [OVAL security stream](https://security.tuxcare.com/oval/els_os/centos8.5els/oval.xml) — OpenSCAP-compatible vulnerability data
* ⚡ [CVE tracker](https://cve.tuxcare.com/els/cve) — Track vulnerabilities (shown in all tabs)

</WhatsNext>
```

**Usage example** (with custom title and image icons):

```markdown
<WhatsNext>
<template #title>Related resources</template>

* ![](/images/icon.webp) [Link text](/path/) — Description here

</WhatsNext>
```

**Markdown format per list item**:

```
* [VERSION_TAG] ICON [Link text](url) — Description
```

Where:
- `[VERSION_TAG]` — optional, e.g. `[8.4]`, used only with `:versions` prop
- `ICON` — emoji (e.g. `🔒`) or markdown image (`![](/images/icon.webp)`)
- `[Link text](url)` — the card title and destination (required)
- `— Description` — text after the em-dash becomes the card subtitle (optional)

## Shared choice (TableTabs and CodeTabs)

A page asks the same question many times — RPM or DEB, Maven or Gradle, the Composer command
or the file — and the reader should answer it once. Both components share one answer.

**How blocks are matched**: by the first option's name with anything in brackets removed, plus
how many options there are. So all of these answer together:

- `Maven (pom.xml) / Gradle (build.gradle)`, `Maven (~/.m2/settings.xml) / Gradle (~/.gradle/gradle.properties)`
  and `Maven / Gradle`
- `Composer CLI / composer.json` and `Composer CLI / auth.json`
- an `RPM / DEB / APK` table and the `RPM / DEB / APK` commands under it

What is stored is the option's **name and its position**. The name is tried first, so a page
listing *Java / JavaScript / Python / PHP / .NET* gives a reader who chose PHP that PHP, not
whatever now sits in PHP's old place. The position is the fallback, and it is what lets
differently worded sets follow each other. Sets of a different length stay separate: picking
APK in an `RPM / DEB / APK` row leaves an `RPM / DEB` row alone.

**When the match is wrong**: name the group yourself with `group`, on either component. Blocks
sharing a `group` answer together whatever they are called, and a block with a `group` of its
own is matched with nothing else. Reach for it when two sets of the same length start with the
same option but offer different ones after it — `Java / .NET` and `Java / Go` would otherwise
hand a reader who chose .NET the Go feeds, which is why the ecosystem block in
`managing-els-repository` carries `group="els-repository-sources"`.

    <TableTabs group="package-format">
    <CodeTabs group="package-format" :tabs="[ ... ]" />

The answer is kept in `localStorage`, so it also carries to the next page.
