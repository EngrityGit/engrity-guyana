import Image from "next/image";
import Link from "next/link";
import { Lightbulb } from "lucide-react";
import type { Block } from "@/data/blog";
import { youtubeId } from "@/lib/blog";
import { slugify } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { YouTubeEmbed } from "./YouTubeEmbed";

/** Minimal inline markdown: **bold**, *italic*, [text](url). */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) return /^https?:/.test(m[2]) ? <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a> : <Link key={i} href={m[2]}>{m[1]}</Link>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

function Figure({ children, caption }: { children: React.ReactNode; caption?: string }) {
  return (
    <figure className="not-prose">
      <div className="overflow-hidden rounded-card bg-surface">{children}</div>
      {caption && <figcaption className="mt-3 text-center text-sm text-ink/80">{caption}</figcaption>}
    </figure>
  );
}

export function BlogRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-engrity">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading": {
            const id = slugify(b.text);
            return b.level === 3 ? <h3 key={i} id={id}>{b.text}</h3> : <h2 key={i} id={id}>{b.text}</h2>;
          }
          case "paragraph":
            return <p key={i}><Inline text={b.text} /></p>;
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return <Tag key={i}>{b.items.map((it, j) => <li key={j}><Inline text={it} /></li>)}</Tag>;
          }
          case "image":
            return (
              <Figure key={i} caption={b.caption}>
                <Image src={b.src} alt={b.alt} width={b.width ?? 1600} height={b.height ?? 900} sizes="(min-width:1024px) 760px, 100vw" className="h-auto w-full" />
              </Figure>
            );
          case "gallery":
            return (
              <div key={i} className="grid gap-3 sm:grid-cols-2">
                {b.images.map((im) => (
                  <div key={im.src} className="overflow-hidden rounded-3xl bg-surface">
                    <Image src={im.src} alt={im.alt} width={1200} height={900} sizes="(min-width:1024px) 380px, 50vw" className="h-auto w-full" />
                  </div>
                ))}
              </div>
            );
          case "video":
            return (
              <Figure key={i} caption={b.caption}>
                <video controls preload="none" playsInline poster={b.poster} className="aspect-video w-full bg-ink">
                  <source src={b.src} type={b.src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
                  Your browser does not support embedded video.
                </video>
              </Figure>
            );
          case "youtube": {
            const id = youtubeId(b.url);
            if (!id) return null;
            return <Figure key={i} caption={b.caption}><YouTubeEmbed id={id} title={b.title} /></Figure>;
          }
          case "quote":
            return (
              <blockquote key={i} className="rounded-card bg-surface p-8 text-2xl font-bold leading-snug text-brand">
                “{b.text}”{b.cite && <footer className="mt-3 text-base font-semibold text-ink">— {b.cite}</footer>}
              </blockquote>
            );
          case "callout":
            return (
              <aside key={i} className="flex gap-4 rounded-card bg-tint p-6 md:p-8">
                <Lightbulb aria-hidden className="mt-1 size-6 shrink-0 text-brand" />
                <div>{b.title && <p className="font-extrabold text-ink">{b.title}</p>}<p className="mt-1"><Inline text={b.text} /></p></div>
              </aside>
            );
          case "cta":
            return (
              <div key={i} className="rounded-card bg-surface p-8 text-center md:p-10">
                <p className="text-h3 font-extrabold text-brand">{b.title}</p>
                {b.text && <p className="mx-auto mt-2 max-w-lg">{b.text}</p>}
                <div className="mt-6"><Button href={b.href}>{b.label}</Button></div>
              </div>
            );
        }
      })}
    </div>
  );
}
