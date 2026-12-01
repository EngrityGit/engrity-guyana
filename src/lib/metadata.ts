import type { Metadata } from "next";
import { abs, site } from "./site";

type Options = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
};

/** Reusable SEO helper — use on every page so titles, canonicals, OG and Twitter stay consistent. */
export function buildMetadata({
  title, description, path, keywords, image, type = "website", publishedTime, modifiedTime, noindex, absoluteTitle,
}: Options): Metadata {
  const url = abs(path);
  const images = [{ url: image ? (image.startsWith("http") ? image : abs(image)) : abs("/opengraph-image.png"), width: 1200, height: 630, alt: title }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
      type, url, title, description, siteName: site.name, locale: site.locale, images,
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

/** Keyword set shared by most pages; page-specific keywords are appended. */
export const baseKeywords = [
  "inspection company in Guyana",
  "quality control Guyana",
  "QA/QC services Guyana",
  "third-party inspection Guyana",
  "NDT Guyana",
  "Engrity Guyana",
];
