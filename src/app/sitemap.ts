import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { abs } from "@/lib/site";
import { inspectionHref, inspectionServices } from "@/content/inspectionServices";

const BUILD = new Date();

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/inspection", priority: 0.9, changeFrequency: "monthly" },
  ...inspectionServices.map((s) => ({ path: inspectionHref(s.slug), priority: 0.8, changeFrequency: "monthly" as const })),
  { path: "/compliance", priority: 0.9, changeFrequency: "monthly" },
  { path: "/training", priority: 0.8, changeFrequency: "monthly" },
  { path: "/staffing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/book-inspection", priority: 0.9, changeFrequency: "monthly" },
  { path: "/book-consultation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const latest = posts[0] ? new Date(posts[0].updated ?? posts[0].date) : BUILD;
  return [
    ...pages.map((p) => ({ url: abs(p.path), lastModified: p.path === "/blog" ? latest : BUILD, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...posts.map((p) => ({
      url: abs(`/blog/${p.slug}`),
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...(p.cover.src.endsWith(".svg") ? {} : { images: [p.cover.src.startsWith("http") ? p.cover.src : abs(p.cover.src)] }),
    })),
  ];
}
