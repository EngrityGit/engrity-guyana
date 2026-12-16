import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { abs } from "@/lib/site";
import { inspectionHref, inspectionServices } from "@/content/inspectionServices";
import { vacancies } from "@/data/listings";

const BUILD = new Date();

const staticPages: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/inspection", priority: 0.9, changeFrequency: "monthly" },
  { path: "/compliance", priority: 0.9, changeFrequency: "monthly" },
  { path: "/training", priority: 0.8, changeFrequency: "monthly" },
  { path: "/staffing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/book-inspection", priority: 0.9, changeFrequency: "monthly" },
  { path: "/book-consultation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.8, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const latestPost = posts[0] ? new Date(posts[0].updated ?? posts[0].date) : BUILD;

  return [
    // 1. Static Core Pages
    ...staticPages.map((p) => ({
      url: abs(p.path),
      lastModified: p.path === "/blog" ? latestPost : BUILD,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),

    // 2. Dynamic Inspection Services (/inspection/[slug])
    ...inspectionServices.map((s) => ({
      url: abs(inspectionHref(s.slug)),
      lastModified: BUILD,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),

    // 3. Dynamic Job Vacancies (/careers/[slug])
    ...vacancies.map((v) => ({
      url: abs(`/careers/${v.slug}`),
      lastModified: new Date(v.posted),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),

    // 4. Dynamic Blog Posts (/blog/[slug])
    ...posts.map((p) => ({
      url: abs(`/blog/${p.slug}`),
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...(p.cover?.src && !p.cover.src.endsWith(".svg")
        ? { images: [p.cover.src.startsWith("http") ? p.cover.src : abs(p.cover.src)] }
        : {}),
    })),
  ];
}