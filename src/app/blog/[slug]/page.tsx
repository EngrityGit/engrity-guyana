import type { Metadata } from "next";
import { Photo } from "@/components/ui/Photo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Mail, MessageCircle, Share2, User } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { abs } from "@/lib/site";
import { articleSchema, breadcrumbSchema, graph, videoSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";
import { getPost, getPosts, getRelated, getToc, postReadingTime, youtubeId } from "@/lib/blog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container, Section } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { BlogRenderer } from "@/components/blog/BlogRenderer";
import { PostCard } from "@/components/blog/PostCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Eyebrow } from "@/components/ui/Typography";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, type: "article",
    keywords: post.tags, image: post.cover.src.endsWith(".svg") ? undefined : `${post.cover.src}${post.cover.src.includes("?") ? "&" : "?"}auto=format&fit=crop&w=1200&h=630&q=75`,
    publishedTime: post.date, modifiedTime: post.updated ?? post.date,
  });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const url = abs(path);
  const toc = getToc(post.blocks).filter((t) => t.level === 2);
  const related = getRelated(post);
  const crumbs = [{ name: "Blog", path: "/blog" }, { name: post.title, path }];
  const videos = post.blocks.flatMap((b) => {
    if (b.type !== "youtube") return [];
    const id = youtubeId(b.url);
    return id ? [videoSchema({ name: b.title, description: b.caption ?? post.excerpt, thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, uploadDate: post.date, embedUrl: `https://www.youtube-nocookie.com/embed/${id}` })] : [];
  });
  const share = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(post.title);

  return (
    <>
      <JsonLd data={graph(
        articleSchema({ title: post.title, description: post.excerpt, path, image: post.cover.src.endsWith(".svg") ? "/opengraph-image.png" : `${post.cover.src}${post.cover.src.includes("?") ? "&" : "?"}auto=format&fit=crop&w=1200&h=630&q=75`, datePublished: post.date, dateModified: post.updated, author: post.author }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        ...videos,
      )} />

      <article>
        <header className="relative overflow-hidden pt-8 pb-10 md:pt-12">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
          <Container>
            <div className="hero-in"><Breadcrumbs items={crumbs} /></div>
            <div className="mx-auto mt-10 max-w-4xl text-center">
              <div className="hero-in" style={{ "--d": 60 } as React.CSSProperties}><Eyebrow className="justify-center">{post.category}</Eyebrow></div>
              <h1 className="text-h1 hero-in mt-4" style={{ "--d": 120 } as React.CSSProperties}>{post.title}</h1>
              <p className="text-lead hero-in mx-auto mt-6 max-w-3xl" style={{ "--d": 200 } as React.CSSProperties}>{post.excerpt}</p>
              <p className="hero-in mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-ink" style={{ "--d": 260 } as React.CSSProperties}>
                <span className="inline-flex items-center gap-1.5"><User aria-hidden className="size-4 text-brand" />{post.author}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="inline-flex items-center gap-1.5"><Clock aria-hidden className="size-4 text-brand" />{postReadingTime(post)} min read</span>
              </p>
            </div>
          </Container>
        </header>

        <Container>
          <div className="overflow-hidden rounded-[2rem] bg-surface">
            <Photo src={post.cover.src} alt={post.cover.alt} priority sizes="(min-width:1280px) 1180px, 100vw" className="aspect-[16/8] w-full" />
          </div>
        </Container>

        <Section className="pt-12 md:pt-16">
          <Container className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div className="mx-auto w-full max-w-[760px]">
              <BlogRenderer blocks={post.blocks} />
              <ul aria-label="Tags" className="mt-12 flex flex-wrap gap-2">
                {post.tags.map((t) => <li key={t} className="rounded-full bg-surface px-4 py-1.5 text-sm font-semibold">{t}</li>)}
              </ul>
            </div>
            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              {toc.length > 1 && (
                <nav aria-label="Table of contents" className="rounded-card bg-surface p-6">
                  <p className="font-extrabold text-ink">In this article</p>
                  <ol className="mt-3 space-y-2 text-[0.95rem]">
                    {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="font-medium hover:text-brand-ink hover:underline">{t.text}</a></li>)}
                  </ol>
                </nav>
              )}
              <div className="rounded-card bg-tint p-6">
                <p className="flex items-center gap-2 font-extrabold text-ink"><Share2 aria-hidden className="size-4" />Share</p>
                <ul className="mt-3 space-y-2 font-semibold text-brand-ink">
                  <li><a className="hover:underline" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`}>LinkedIn</a></li>
                  <li><a className="hover:underline" target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${share}`}>Facebook</a></li>
                  <li><a className="inline-flex items-center gap-1.5 hover:underline" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${shareTitle}%20${share}`}><MessageCircle aria-hidden className="size-4" />WhatsApp</a></li>
                  <li><a className="inline-flex items-center gap-1.5 hover:underline" href={`mailto:?subject=${shareTitle}&body=${share}`}><Mail aria-hidden className="size-4" />Email</a></li>
                </ul>
              </div>
            </aside>
          </Container>
        </Section>
      </article>

      {related.length > 0 && (
        <Section tone="surface">
          <Container>
            <h2 className="text-h2 font-extrabold text-brand">Keep reading</h2>
            <ul data-stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
            </ul>
            <p className="mt-8"><Link href="/blog" className="font-bold text-brand-ink hover:underline">← All articles</Link></p>
          </Container>
        </Section>
      )}

      <CtaBand title="Talk to the Engrity Guyana team" ctas={[{ label: "Book a Consultation", href: "/book-consultation" }, { label: "Book an Inspection", href: "/book-inspection", variant: "white" }]} />
    </>
  );
}
