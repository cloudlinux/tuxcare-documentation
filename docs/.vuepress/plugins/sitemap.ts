import { fs } from "@vuepress/utils";

/**
 * Build-time XML sitemap (https://www.sitemaps.org/protocol.html).
 *
 * Writes <dest>/sitemap.xml after the site is generated. It lists every page
 * VuePress builds, except:
 *   - the 404 page;
 *   - pages whose frontmatter `head` sets `<meta name="robots">` to noindex
 *     (for example, the local-mirror guides).
 *
 * Legacy URLs from routes.json are not pages, so they never appear here.
 */

const HOSTNAME = "https://docs.tuxcare.com";

function isNoindex(page: any): boolean {
  const head = Array.isArray(page.frontmatter?.head) ? page.frontmatter.head : [];
  return head.some(
    ([tag, attrs]: [string, Record<string, string>]) =>
      tag === "meta" &&
      String(attrs?.name).toLowerCase() === "robots" &&
      /noindex/i.test(String(attrs?.content))
  );
}

function isNotFound(page: any): boolean {
  return page.path === "/404.html" || page.frontmatter?.layout === "NotFound";
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const sitemapPlugin = {
  name: "els-sitemap",
  onGenerated: async (app: any) => {
    const urls = app.pages
      .filter((page: any) => !isNotFound(page) && !isNoindex(page))
      .map((page: any) => `${HOSTNAME}${encodeURI(page.path)}`)
      .sort();

    const xml =
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((u: string) => `  <url><loc>${escapeXml(u)}</loc></url>`).join("\n") +
      "\n</urlset>\n";

    await fs.writeFile(app.dir.dest("sitemap.xml"), xml);
  },
};
