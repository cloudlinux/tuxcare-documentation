import { execFileSync } from "node:child_process";
import { path } from "@vuepress/utils";

/**
 * Build-time "Last updated" date, rendered directly below the <h1> of every
 * guide.
 *
 *   1. One `git log` pass over the docs source dir builds a
 *      <page file> -> <date> map. A page's date is the date of the most recent
 *      commit that touched its markdown file and that was not a purely
 *      cosmetic one (see COSMETIC_SUBJECT).
 *   2. extendsMarkdown: a core rule splices a <div class="page-last-updated">
 *      in right after the first h1. It is plain HTML built at parse time, so
 *      the date is in the SSR output that crawlers and LLMs read - it does not
 *      depend on client-side JS, and it carries a machine-readable
 *      <time datetime="YYYY-MM-DD">.
 *
 * Per-page frontmatter overrides the git date:
 *
 *   lastUpdated: 2026-11-20   # use this date instead of the git one
 *   lastUpdated: false        # render no date on this page
 *
 * Pages that set a `layout` (the home page, 404) never get a date.
 *
 * Requires full git history at build time: a shallow clone dates every file
 * from the single commit it has, so the map is left empty instead and no page
 * shows a date. .github/workflows/deploy.yml checks out with fetch-depth: 0.
 */

/**
 * Conventional-commit types this repo already uses for changes that do not
 * alter what a reader sees (`perf(build):`, `fix(theme):` style). A commit
 * whose subject starts with one of them does not move a page's date - unless
 * the page has no other commit at all.
 *
 * `revert:` is deliberately not here: undoing a change changes what the page
 * says, so it should move the date like any other content commit.
 */
const COSMETIC_SUBJECT = /^(?:chore|style|ci|build|perf|refactor|test)(?:\([^)]*\))?!?:/i;

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Marks the header line of each commit in the `git log` output below.
const COMMIT_MARK = "\u0001";

function git(repoRoot: string, args: string[]): string {
  return execFileSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
}

/**
 * Map of page file path (relative to the docs source dir) -> ISO date of the
 * last substantive commit. Empty when git history is unavailable.
 */
function buildDateMap(sourceDir: string): Map<string, string> {
  const dates = new Map<string, string>();

  let repoRoot: string;
  try {
    repoRoot = git(sourceDir, ["rev-parse", "--show-toplevel"]).trim();
    if (git(repoRoot, ["rev-parse", "--is-shallow-repository"]).trim() === "true") {
      console.warn(
        "[els-last-updated] shallow git clone: no page will show a Last updated date. " +
          "Check out with fetch-depth: 0.",
      );
      return dates;
    }
  } catch {
    // No git available (a published tarball, a sandbox): skip the dates
    // rather than print a wrong one.
    return dates;
  }

  const pathspec = path.relative(repoRoot, sourceDir) || ".";
  // %cs is the committer date as YYYY-MM-DD, the same date `git log` shows -
  // no timezone arithmetic of our own to get wrong. Merge commits are skipped:
  // `git log --name-only` lists no files for them anyway, and the date wanted
  // is the one the page was written on, not the one its branch landed on.
  const log = git(repoRoot, [
    "log",
    "--no-merges",
    `--pretty=format:${COMMIT_MARK}%cs %s`,
    "--name-only",
    "--",
    pathspec,
  ]);

  // Commits are listed newest first, so the first commit that names a file
  // is that file's last change. Files only ever touched by cosmetic commits
  // are filled in from `fallback` afterwards.
  const fallback = new Map<string, string>();
  let date = "";
  let cosmetic = false;

  for (const line of log.split("\n")) {
    if (line.startsWith(COMMIT_MARK)) {
      const header = line.slice(COMMIT_MARK.length);
      date = ISO_DATE.test(header.slice(0, 10)) ? header.slice(0, 10) : "";
      cosmetic = COSMETIC_SUBJECT.test(header.slice(11));
      continue;
    }
    if (!line || !date || !line.endsWith(".md")) continue;

    // `git log` prints paths from the repo root; pages are keyed from the
    // docs source dir. Quoted paths (unusual characters in a filename) are
    // left alone - they will simply not match a page.
    const key = path.relative(sourceDir, path.resolve(repoRoot, line));
    const target = cosmetic ? fallback : dates;
    if (!target.has(key)) target.set(key, date);
  }

  for (const [key, value] of fallback) {
    if (!dates.has(key)) dates.set(key, value);
  }

  return dates;
}

/**
 * Accepts `lastUpdated: 2026-11-20` and a YAML date, rejects anything else.
 *
 * The shape of the string is not enough: "2026-13-01" matches ISO_DATE but is
 * not a date, and Intl throws on it; "2026-02-30" silently rolls over to
 * March 2, which would put one date in `datetime` and another in the text.
 * So the parsed date has to round-trip back to what was written.
 */
function frontmatterDate(value: unknown): string {
  if (value instanceof Date) {
    return isNaN(value.getTime()) ? "" : value.toISOString().slice(0, 10);
  }
  const text = String(value ?? "").trim();
  if (!ISO_DATE.test(text)) return "";
  const parsed = new Date(`${text}T00:00:00Z`);
  return !isNaN(parsed.getTime()) && parsed.toISOString().startsWith(text) ? text : "";
}

/**
 * The date a page shows, or "" for none. Shared by the markdown rule and the
 * sitemap so <lastmod> and the visible date can never disagree.
 */
export function resolveDate(
  dates: Map<string, string>,
  filePathRelative: string,
  frontmatter: Record<string, any> = {},
): string {
  if (!filePathRelative) return "";
  // HomeLayout / NotFound are not guides.
  if (frontmatter.layout) return "";
  if (frontmatter.lastUpdated === false) return "";
  return frontmatterDate(frontmatter.lastUpdated) || dates.get(filePathRelative) || "";
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function lastUpdatedBlock(date: string): string {
  const label = DATE_FORMAT.format(new Date(`${date}T00:00:00Z`));
  return (
    '<div class="page-last-updated">Last updated: ' +
    `<time datetime="${escapeHtml(date)}">${escapeHtml(label)}</time></div>\n`
  );
}

function insertAfterTitle(md: any, dates: Map<string, string>): void {
  md.core.ruler.push("els_last_updated", (state: any) => {
    const env = state.env || {};
    const date = resolveDate(dates, env.filePathRelative || "", env.frontmatter || {});
    if (!date) return;

    const tokens = state.tokens;
    const open = tokens.findIndex(
      (t: any) => t.type === "heading_open" && t.tag === "h1",
    );
    if (open === -1) return;
    const close = tokens.findIndex(
      (t: any, i: number) => i > open && t.type === "heading_close" && t.tag === "h1",
    );
    if (close === -1) return;

    const block = new state.Token("html_block", "", 0);
    block.content = lastUpdatedBlock(date);
    tokens.splice(close + 1, 0, block);
  });
}

let cached: { sourceDir: string; dates: Map<string, string> } | null = null;

/** The date map, built once per build. Also used for sitemap <lastmod>. */
export function getLastUpdatedMap(sourceDir: string): Map<string, string> {
  if (!cached || cached.sourceDir !== sourceDir) {
    cached = { sourceDir, dates: buildDateMap(sourceDir) };
  }
  return cached.dates;
}

export const lastUpdatedPlugin = {
  name: "els-last-updated",
  extendsMarkdown: (md: any, app: any) => {
    insertAfterTitle(md, getLastUpdatedMap(app.dir.source()));
  },
};
