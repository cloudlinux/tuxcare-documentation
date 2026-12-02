/**
 * Self-referencing canonical link (https://developers.google.com/search/docs/
 * crawling-indexing/consolidate-duplicate-urls).
 *
 * Adds <link rel="canonical" href="https://docs.tuxcare.com/<page path>/"> to
 * the <head> of every page, so each page declares its own URL as the one to
 * index. Without it, the same content reached through another URL (http://,
 * the .html form of the path, a URL with tracking parameters, a scraped copy)
 * can be indexed instead.
 *
 * The URL is built exactly as sitemap.xml builds it (plugins/sitemap.ts), so a
 * page's canonical and its sitemap entry are always the same string.
 *
 * Skipped:
 *   - the 404 page, which has no canonical URL of its own;
 *   - pages whose frontmatter `head` sets <meta name="robots"> to noindex (the
 *     local-mirror guides). A canonical asks a crawler to index this URL and
 *     noindex asks it not to index the page at all; sending both is a
 *     contradiction, and these pages are out of the sitemap for the same
 *     reason.
 */

const HOSTNAME = "https://docs.tuxcare.com";

function headOf(page: any): any[] {
  return Array.isArray(page.frontmatter?.head) ? page.frontmatter.head : [];
}

function isNoindex(page: any): boolean {
  return headOf(page).some(
    ([tag, attrs]: [string, Record<string, string>]) =>
      tag === "meta" &&
      String(attrs?.name).toLowerCase() === "robots" &&
      /noindex/i.test(String(attrs?.content)),
  );
}

function isNotFound(page: any): boolean {
  return page.path === "/404.html" || page.frontmatter?.layout === "NotFound";
}

function hasCanonical(page: any): boolean {
  return headOf(page).some(
    ([tag, attrs]: [string, Record<string, string>]) =>
      tag === "link" && String(attrs?.rel).toLowerCase() === "canonical",
  );
}

export const canonicalPlugin = {
  name: "els-canonical",
  extendsPage: (page: any) => {
    // A page that sets its own canonical in frontmatter keeps it: that is how
    // a page that duplicates another one points at the original.
    if (isNotFound(page) || isNoindex(page) || hasCanonical(page)) return;

    page.frontmatter.head = headOf(page);
    page.frontmatter.head.push([
      "link",
      { rel: "canonical", href: `${HOSTNAME}${encodeURI(page.path)}` },
    ]);
  },
};
