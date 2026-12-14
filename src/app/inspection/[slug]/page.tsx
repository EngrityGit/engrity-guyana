import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { inspectionHref, inspectionServices } from "@/content/inspectionServices";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/PageHero";
import { ListCards } from "@/components/sections/ListCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { InspectionShowcase } from "@/components/sections/InspectionShowcase";
import { FaqSection } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Section } from "@/components/ui/Container";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => inspectionServices.find((s) => s.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => inspectionServices.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return buildMetadata({ title: s.seoTitle, absoluteTitle: true, description: `${s.h1}: ${s.short} ${s.lead}`.slice(0, 158), path: inspectionHref(s.slug), keywords: s.keywords });
}

export default async function InspectionServicePage({ params }: Props) {
  const s = find((await params).slug);
  if (!s) notFound();
  const path = inspectionHref(s.slug);
  const name = s.title.toLowerCase().replace(/\b(api|qa\/qc)\b/g, (m) => m.toUpperCase());
  const crumbs = [{ name: "Inspection & Testing", path: "/inspection" }, { name: s.title, path }];
  const faqs = [
    { q: `What is included in ${name}?`, a: `${s.scope.join("; ")}. The final scope is agreed for each project.` },
    { q: "Where in Guyana do you provide this service?", a: s.where },
    { q: "What records will we receive?", a: `${s.deliverables.join(", ")}.` },
  ];
  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: s.h1, description: s.lead, path }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        serviceSchema({ name: s.h1, description: s.lead, path, serviceType: s.title }),
        faqSchema(faqs),
      )} />
      <PageHero image={s.image} eyebrow="Inspection & Testing" title={s.h1} lead={s.lead} crumbs={crumbs} icon={s.icon}
        ctas={[{ label: "Book an inspection", href: "/book-inspection" }, { label: "Book a consultation", href: "/book-consultation", variant: "outline" }]} />
      <ListCards eyebrow="Scope" title={`What our ${name} covers`} tone="surface" groups={[
        { title: "Inspection scope", icon: s.icon, items: s.scope },
        { title: "What you receive", icon: s.icon, items: s.deliverables },
      ]} />
      <Section>
        <Container>
          <h2 className="text-h3 font-extrabold text-brand">Where we work</h2>
          <p className="text-lead mt-4 max-w-3xl">{s.where}</p>
          <p className="mt-4 max-w-3xl">Work is aligned with applicable ASME, API, AWS, ASTM, ISO and project requirements, subject to relevant qualifications and authorizations. <Link href={`/blog/${s.post}`} className="font-bold text-brand-ink underline">Read our {name} guide</Link>.</p>
        </Container>
      </Section>
      <FaqSection faqs={faqs} />
      <InspectionShowcase title="Related inspection services" exclude={s.slug} />
      <CtaBand title={`Request ${name}`} text="Share your scope, location and timing and our team will respond with next steps." ctas={[{ label: "Book an inspection", href: "/book-inspection" }]} />
    </>
  );
}
