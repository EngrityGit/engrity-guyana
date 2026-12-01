"use client";

import { useState } from "react";
import type { Post } from "@/data/blog";
import { cn } from "@/lib/utils";
import { PostCard } from "./PostCard";

/** Client-side category filter. All posts are still rendered in the HTML on first load (good for SEO). */
export function BlogGrid({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? posts : posts.filter((p) => p.category === active);
  return (
    <div>
      <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)}
            className={cn("rounded-full px-5 py-2.5 font-bold transition-colors", active === c ? "bg-brand-strong text-white" : "bg-surface text-ink hover:bg-tint")}>
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => <li key={p.slug}><PostCard post={p} priority={i < 3} /></li>)}
      </ul>
    </div>
  );
}
