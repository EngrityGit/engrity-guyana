import type { Metadata } from "next";
import { Photo } from "@/components/ui/Photo";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { abs } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { getCategories, getPosts, postReadingTime } from "@/lib/blog";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Section } from "@/components/ui/Container";

const description = "Insights from Engrity Guyana on inspection, NDT, QA/QC, independent compliance verification, technical training and building local workforce capability in Guyana.";
export const metadata: Metadata = buildMetadata({
  title: "Blog & Insights | Inspection, QA/QC, Compliance & Training in Guyana",
  absoluteTitle: true, description, path: "/blog",
  keywords: ["inspection blog Guyana", "QA/QC insights", "NDT explained", "compliance verification guide", "technical training Guyana"],
});
const crumbs = [{ name: "Blog", path: "/blog" }];

export default function BlogPage() {
  const posts = getPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);

  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: "Engrity Guyana Blog", description, path: "/blog", type: "CollectionPage" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        { "@type": "ItemList", itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/blog/${p.slug}`), name: p.title })) },
      )} />
      <PageHero image="pipesPlant" eyebrow="Blog & insights" title="Insights on Quality, Compliance and Talent" lead="Practical guides and perspectives from the Engrity Guyana team on inspection, QA/QC, independent verification and building local technical capability." crumbs={crumbs} icon={Newspaper} chips={["Inspection", "Compliance", "Training"]} />

      <Section className="pt-4 md:pt-8">
        <Container>
          {posts.length === 0 ? (
            <EmptyState icon={Newspaper} title="No articles yet" text="Check back soon for insights from the Engrity Guyana team." />
          ) : (
            <>
              {featured && (
                <article data-tilt className="group relative grid overflow-hidden rounded-[2.25rem] bg-tint lg:grid-cols-2">
                  <Photo src={featured.cover.src} alt={featured.cover.alt} priority sizes="(min-width:1024px) 600px, 100vw" className="aspect-[16/10] size-full lg:aspect-auto" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <p className="text-sm font-extrabold tracking-[0.14em] text-brand-ink uppercase">Featured · {featured.category}</p>
                    <h2 className="text-h2 mt-3 font-extrabold text-brand"><Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 after:content-['']">{featured.title}</Link></h2>
                    <p className="mt-4 text-lg">{featured.excerpt}</p>
                    <p className="mt-6 flex items-center gap-2 font-bold text-brand-ink">Read article <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" /></p>
                    <p className="mt-2 text-sm text-ink/80"><time dateTime={featured.date}>{formatDate(featured.date)}</time> · {postReadingTime(featured)} min read</p>
                  </div>
                </article>
              )}
              {rest.length > 0 && <div className="mt-14"><BlogGrid posts={rest} categories={getCategories()} /></div>}
            </>
          )}
        </Container>
      </Section>

      <CtaBand title="Have a question about your project?" ctas={[{ label: "Book a Consultation", href: "/book-consultation" }, { label: "Contact Our Team", href: "/contact", variant: "white" }]} />
    </>
  );
}
