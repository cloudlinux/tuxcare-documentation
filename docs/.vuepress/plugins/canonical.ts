import { explicitCanonical, isNoindex, isNotFound, addSelfCanonical } from "./indexable";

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
 * Which pages get one, and the URL, come from plugins/indexable.ts, the same
 * module sitemap.ts uses, so a page's canonical and its sitemap entry match.
 *
 * Skipped:
 *   - the 404 page, which has no canonical URL of its own;
 *   - noindex pages (the local-mirror guides): a canonical asks a crawler to
 *     index this URL and noindex asks it not to, so sending both contradicts;
 *   - pages that set their own canonical in frontmatter, which keep it. That
 *     is how a near-duplicate points at its main page.
 */
export const canonicalPlugin = {
  name: "els-canonical",
  extendsPage: (page: any) => {
    if (isNotFound(page) || isNoindex(page) || explicitCanonical(page)) return;
    addSelfCanonical(page);
  },
};
