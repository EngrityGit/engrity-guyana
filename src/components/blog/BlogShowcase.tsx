import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/data/blog";
import { Photo } from "@/components/ui/Photo";
import { formatDate } from "@/lib/utils";
import { postReadingTime } from "@/lib/blog";

/** Featured post (left) + compact list with thumbnails (right), like the Rise at Seven blog index. */
export function BlogShowcase({ posts }: { posts: Post[] }) {
  const [first, ...rest] = posts;
  if (!first) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
      <article data-tilt className="group relative overflow-hidden rounded-[1.75rem] bg-white">
        <Photo src={first.cover.src} alt={first.cover.alt} sizes="(min-width:1024px) 640px, 100vw" className="aspect-[16/11]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
        <div className="p-7 md:p-9">
          <p className="text-sm font-bold text-brand-ink">{first.category}</p>
          <h3 className="mt-2 text-2xl leading-tight font-extrabold text-ink md:text-3xl"><Link href={`/blog/${first.slug}`} className="after:absolute after:inset-0 after:content-['']">{first.title}</Link></h3>
          <p className="mt-3">{first.excerpt}</p>
          <p className="mt-4 text-sm text-ink/70">{formatDate(first.date)} · {postReadingTime(first)} min read</p>
        </div>
      </article>
      <ul className="flex flex-col">
        {rest.map((p) => (
          <li key={p.slug} className="border-b border-line first:border-t">
            <Link href={`/blog/${p.slug}`} className="group flex items-center gap-5 py-5">
              <Photo src={p.cover.src} alt={p.cover.alt} sizes="120px" className="size-24 shrink-0 rounded-2xl md:size-28" imgClassName="transition-transform duration-500 group-hover:scale-110" />
              <span className="flex-1">
                <span className="block text-lg leading-snug font-bold text-ink transition-colors group-hover:text-brand-ink md:text-xl">{p.title}</span>
                <span className="mt-2 block text-sm text-ink/70">{p.category} · {postReadingTime(p)} min</span>
              </span>
              <ArrowUpRight aria-hidden className="size-5 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
