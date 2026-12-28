# AGENTS.md

Public TuxCare documentation (VuePress). Pages live in `docs/`: one folder per page, each page a
`README.md`. Use Yarn, never npm — npm conflicts with the deploy workflow. For the Node and Yarn
versions, match what CI uses in `.github/workflows/`.

```bash
yarn install --frozen-lockfile
yarn docs:dev      # local preview
yarn docs:build    # the build the PR has to pass
```

## Sources of Truth

Read these; do not restate them here or in a prompt. Ask the task author about a convention you
cannot find here — never invent one.

| What | Where |
| --- | --- |
| Page templates, components, structure, AI limits | [Style Guide](https://cloudlinux.slite.com/app/docs/1hyZVWiXtbOEwb) |
| Terms, prohibited phrases, spelling and casing | [Terminology & Word List](https://cloudlinux.slite.com/app/docs/scEvJew64pBSJQ) |
| Repo layout, branch and PR flow, review, merge | [Client Documentation Process](https://cloudlinux.slite.com/app/docs/zcwVZkVmtoND2f) |
| The same terminology and style as checks | `.vale.ini` and `styles/TuxCare/` — see README |
| CVE and fixed-version data | [CVE Tracker](https://cve.tuxcare.com/els/cve) |

## Facts

- Publish only what you verified against a source: the code, the repository, the build or release
  system, or the product owner (through the task author).
- A fact you do not know is not written: ask the task author before opening the PR. Never send readers
  to sales or support in its place — they act on it, and the team they reach has no answer. Send
  readers there only for the cases below.

## Where to Send Readers

- `sales@tuxcare.com` — prospective customers: a feature, version, OS or architecture not yet offered,
  licensing, and access credentials (Nexus logins, registry tokens).
- [TuxCare Support Portal](https://tuxcare.com/support-portal/) — customers using a product they already
  have: signature and key verification, SBOM availability, source archives, errors.

## Verify Versions and Product Names

On Endless Lifecycle Support (ELS) product pages, check every TuxCare version and product name
against the CVE Tracker API before publishing it. JavaScript renders the tracker pages, so fetching
their HTML shows nothing — use the API.

- Published: `/cve-tracker/api/fixes?q=<version>&page_size=50` returns `data[]`. URL-encode `+` as `%2B`.
- Canonical name and license: `/cve-tracker/api/technologies?license=els&q=<name>&page_size=100`
  returns `rows[]`. The name on the page, in the sidebar and in the listing component must equal
  `product` exactly. Fixes ignores `license`, so only Technologies separates ELS from SecureChain.

| Section | What to check |
| --- | --- |
| `els-for-libraries/`, `els-for-runtimes/`, `els-for-applications/`, `securechain/` | Fixes and Technologies |
| `els-for-os/` | Fixes only — OS products are not in Technologies |
| Every other section (ePortal, ePortal API, Radar, KernelCare for IoT, Live Patching Services, Enterprise Support for AlmaLinux, TuxCare CLN, Service Descriptions, local mirrors, overview pages) | Nothing — these have no tracker data. Facts above applies instead |

A version that is not on the tracker is not documented: flag it to the task author.

## When You Change Structure

- New page — add it to `docs/.vuepress/config-client/sidebar.ts` and to the section listing component
  (`ELSTechnology.vue`, `ELSRTechnology.vue`, `ELSApplication.vue`, `SecureChainEcosystemSelector.vue`).
- New section — also `docs/.vuepress/config-client/documents.ts` and `llms.txt`. Pages inside an
  existing section need no entry.
- Page moved, renamed or deleted — add a redirect to `docs/.vuepress/routes.json`. The old URL is
  linked from search engines, the Zendesk KB, tuxcare.com and the CVE Tracker.
- Heading changed — its anchor changed with it. Find the links to the old anchor and fix them.

## Components

Templates and the full list are in the Style Guide. Retired, not for new pages: `ResolvedCveTable`,
per-page copy-button wrappers (copy buttons are global, wired once in `.vuepress/client.ts`), and
new Resolved CVEs tables — fixed-CVE data belongs on the CVE Tracker.

## Before You Open the PR

```bash
vale $(git diff --name-only master... -- '*.md')
yarn docs:build
node scripts/check-llms-links.mjs
yarn a11y                       # only when you touched .vuepress/
```

Fix the Vale findings on the lines you added or changed. Findings on lines you did not touch are
not this PR's work.

## Commits and Review

- Change what the task asks for, and nothing else.
- Branch `elsdoc-<n>`, cut from `master`; the PR targets `master`.
- Put the ELSDOC key in the commit message.
- Stage only the files you edited for this task: `git add -A` and `git add .` are not used here.
- Never commit build output (`docs/.vuepress/dist`, `.temp`, `.cache`) or editor and OS files.
- A human reviews and merges every PR. Nothing written by an agent is self-approved or auto-merged.

An agent also: reads what it needs in Jira but writes only a short English comment there, never a
status or field change; leaves the pull request to the writer; and kills any dev server it started.
