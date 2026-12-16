import { getPosts } from "@/lib/blog";
import { abs, site } from "@/lib/site";
import { vacancies } from "@/data/listings";
import { inspectionServices, inspectionHref } from "@/content/inspectionServices";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]!)
  );

export function GET() {
  const posts = getPosts();

  // 1. Format Blog Posts
  const postItems = posts.map(
    (p) => `<item>
  <title>${esc(p.title)}</title>
  <link>${abs(`/blog/${p.slug}`)}</link>
  <guid isPermaLink="true">${abs(`/blog/${p.slug}`)}</guid>
  <pubDate>${new Date(p.date).toUTCString()}</pubDate>
  <category>${esc(p.category || "Insights")}</category>
  <description>${esc(p.excerpt)}</description>
</item>`
  );

  // 2. Format Job Vacancies
  const vacancyItems = vacancies.map(
    (v) => `<item>
  <title>${esc(`${v.title} — Jobs in Guyana`)}</title>
  <link>${abs(`/careers/${v.slug}`)}</link>
  <guid isPermaLink="true">${abs(`/careers/${v.slug}`)}</guid>
  <pubDate>${new Date(v.posted).toUTCString()}</pubDate>
  <category>${esc(v.discipline || "Careers")}</category>
  <description>${esc(`${v.summary} Location: ${v.location}. Employment Type: ${v.type}.`)}</description>
</item>`
  );

  // 3. Format Inspection Services
  const inspectionItems = inspectionServices.map(
    (s) => `<item>
  <title>${esc(`${s.h1} — Guyana Inspection Services`)}</title>
  <link>${abs(inspectionHref(s.slug))}</link>
  <guid isPermaLink="true">${abs(inspectionHref(s.slug))}</guid>
  <pubDate>${new Date().toUTCString()}</pubDate>
  <category>Inspection &amp; Testing</category>
  <description>${esc(s.lead || s.short)}</description>
</item>`
  );

  const allItems = [...vacancyItems, ...postItems, ...inspectionItems].join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(site.name)} — Inspection, QA/QC &amp; Careers in Guyana</title>
  <link>${abs("/")}</link>
  <description>${esc("Latest QA/QC inspection services, compliance updates, and oil & gas job vacancies in Guyana.")}</description>
  <language>en-GY</language>
  <atom:link href="${abs("/feed.xml")}" rel="self" type="application/rss+xml" />
${allItems}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}