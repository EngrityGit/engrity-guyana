import { Photo } from "@/components/ui/Photo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import { postReadingTime } from "@/lib/blog";

export function PostCard({ post, priority }: { post: Post; priority?: boolean }) {
  return (
    <article data-tilt className="group relative flex h-full flex-col overflow-hidden rounded-card bg-surface transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-lift">
      <Photo src={post.cover.src} alt={post.cover.alt} priority={priority} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="aspect-[16/9]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-sm font-bold text-brand-ink">{post.category}</p>
        <h3 className="mt-2 text-xl leading-snug font-extrabold text-ink">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">{post.title}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.97rem]">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm text-ink/80">
          <span><time dateTime={post.date}>{formatDate(post.date)}</time> · {postReadingTime(post)} min read</span>
          <ArrowUpRight aria-hidden className="size-5 text-brand transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </article>
  );
}
