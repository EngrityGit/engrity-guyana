import { posts, type Block, type Post } from "@/data/blog";
import { readingTime, slugify } from "./utils";

const published = posts.filter((p) => !p.draft).sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const getPosts = () => published;
export const getPost = (slug: string) => published.find((p) => p.slug === slug);
export const getCategories = () => [...new Set(published.map((p) => p.category))];

export function getRelated(post: Post, limit = 3) {
  return published
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || +new Date(b.p.date) - +new Date(a.p.date))
    .slice(0, limit)
    .map((x) => x.p);
}

const stripMd = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "");

export function postText(post: Post) {
  return post.blocks.map((b) => {
    switch (b.type) {
      case "heading": case "paragraph": case "callout": case "quote": return stripMd(b.text);
      case "list": return b.items.map(stripMd).join(" ");
      default: return "";
    }
  }).join(" ");
}
export const postReadingTime = (post: Post) => readingTime(postText(post));

export function getToc(blocks: Block[]) {
  return blocks.flatMap((b) => (b.type === "heading" ? [{ text: b.text, id: slugify(b.text), level: b.level ?? 2 }] : []));
}

/** Extracts the 11-char video id from any common YouTube URL (or accepts a bare id). */
export function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/) ?? url.match(/^([\w-]{11})$/);
  return m?.[1] ?? null;
}
