/**
 * One place that decides which docs pages search engines should index and
 * under which URL. Both plugins/sitemap.ts and plugins/canonical.ts use it, so
 * sitemap.xml and the <link rel="canonical"> tags can never disagree.
 *
 * A page is indexable unless:
 *   - it is the 404 page;
 *   - its frontmatter `head` sets <meta name="robots"> to noindex (for
 *     example, the local-mirror guides);
 *   - its frontmatter `head` sets a canonical that points to another URL (a
 *     near-duplicate that defers to a main page).
 */

export const HOSTNAME = "https://docs.tuxcare.com";

function headOf(page: any): any[] {
  return Array.isArray(page.frontmatter?.head) ? page.frontmatter.head : [];
}

/** The page's own absolute URL, as it appears in sitemap.xml. */
export function pageUrl(page: any): string {
  return `${HOSTNAME}${encodeURI(page.path)}`;
}

export function isNotFound(page: any): boolean {
  return page.path === "/404.html" || page.frontmatter?.layout === "NotFound";
}

export function isNoindex(page: any): boolean {
  return headOf(page).some(
    ([tag, attrs]: [string, Record<string, string>]) =>
      tag === "meta" &&
      String(attrs?.name).toLowerCase() === "robots" &&
      /noindex/i.test(String(attrs?.content)),
  );
}

/** The canonical URL the page sets in its own frontmatter, if any. */
export function explicitCanonical(page: any): string | undefined {
  const link = headOf(page).find(
    ([tag, attrs]: [string, Record<string, string>]) =>
      tag === "link" && String(attrs?.rel).toLowerCase() === "canonical",
  );
  return link ? String(link[1]?.href) : undefined;
}

/** True if the page belongs in sitemap.xml under its own URL. */
export function isIndexable(page: any): boolean {
  if (isNotFound(page) || isNoindex(page)) return false;
  const canonical = explicitCanonical(page);
  return canonical === undefined || canonical === pageUrl(page);
}

/** Adds a self-referencing canonical to the page's frontmatter `head`. */
export function addSelfCanonical(page: any): void {
  page.frontmatter.head = headOf(page);
  page.frontmatter.head.push(["link", { rel: "canonical", href: pageUrl(page) }]);
}
