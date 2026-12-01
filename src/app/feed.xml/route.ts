import { getPosts } from "@/lib/blog";
import { abs, site } from "@/lib/site";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);

export function GET() {
  const posts = getPosts();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(site.name)} — Insights</title>
<link>${abs("/blog")}</link>
<description>${esc("Insights on inspection, QA/QC, compliance verification, training and staffing in Guyana.")}</description>
<language>en</language>
<atom:link href="${abs("/feed.xml")}" rel="self" type="application/rss+xml" />
${posts.map((p) => `<item><title>${esc(p.title)}</title><link>${abs(`/blog/${p.slug}`)}</link><guid isPermaLink="true">${abs(`/blog/${p.slug}`)}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><category>${esc(p.category)}</category><description>${esc(p.excerpt)}</description></item>`).join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
