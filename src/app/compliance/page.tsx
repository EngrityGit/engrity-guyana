import type { Metadata } from "next";
import { ShieldCheck, Info, TrendingUp } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from "@/lib/schema";
import { contactTopics } from "@/lib/forms";
import { projectTypes, type FAQ } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { IconGrid, ListCards } from "@/components/sections/ListCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Section } from "@/components/ui/Container";

const description =
  "Engrity provides independent construction compliance verification, audits, and QA/QC supervision for infrastructure and energy projects across Guyana.";

export const metadata: Metadata = buildMetadata({
  title: "Construction Compliance Verification in Guyana | Engrity",
  absoluteTitle: true,
  description,
  path: "/compliance",
  keywords: [
    "construction compliance verification Guyana",
    "independent construction audit Guyana",
    "infrastructure quality assurance Guyana",
    "project verification Guyana",
    "construction supervision Guyana",
    "third party construction inspection Guyana",
    "QA QC construction audit Georgetown",
    "shorebase construction compliance Guyana",
    "civil engineering quality control Guyana",
    "Guyana building code and standards audit"
  ]
});
const crumbs = [{ name: "Compliance Verification", path: "/compliance" }];
const href = `/book-consultation?topic=${encodeURIComponent(contactTopics[2])}`;
const faqs: FAQ[] = [
  { q: "What is independent compliance verification?", a: "It is an objective, evidence-based assessment of construction quality, workmanship, material compliance and contractual requirements, carried out by a party that is independent of the contractor doing the work." },
  { q: "Who is it for?", a: "Government agencies, project owners, developers and funding organizations that want independent evidence to support decisions, including payment decisions." },
  { q: "Does verification replace statutory approvals or certifying professionals?", a: "No. Our technical assessments support informed decisions and do not replace statutory authorities, designers or appointed certifying professionals." },
  { q: "How do we get started?", a: "Book a consultation to describe the project and what you need verified. We will help define a practical verification scope." },
];

export default function CompliancePage() {
  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: "Compliance Verification", description, path: "/compliance" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        serviceSchema({ name: "Independent Construction Compliance Verification", description, path: "/compliance", serviceType: "Construction compliance verification" }),
        faqSchema(faqs),
      )} />
      <PageHero image="crane" eyebrow="Compliance Verification" title="Independent Verification. Greater Accountability." lead="Public infrastructure represents an investment in Guyana’s future. Engrity offers independent construction compliance verification to government agencies, project owners, developers and funding organizations. Our evidence-based assessments help verify construction quality, workmanship, material compliance and contractual requirements." crumbs={crumbs} icon={ShieldCheck} ctas={[{ label: "Request Independent Compliance Verification", href }]} chips={["Independent", "Evidence-based", "Accountable"]} />

      <IconGrid tone="surface" eyebrow="Projects we support" title="Infrastructure that matters to Guyana" items={projectTypes} />

      <ListCards eyebrow="Our verification services" title="What independent verification covers" columns={2} groups={[
        { title: "Quality & compliance", icon: ShieldCheck, items: ["Independent construction quality audits and site surveillance", "Verification against approved drawings and specifications", "Material quality, workmanship and testing record review", "Contractor quality performance monitoring"] },
        { title: "Progress & close-out", icon: TrendingUp, items: ["Construction progress, quantities and milestone verification", "Deficiency tracking and corrective action monitoring", "Project handover and final completion assessment"] },
      ]} />

      <Section tone="surface">
        <Container className="grid gap-5 lg:grid-cols-2">
          <div data-reveal className="rounded-card bg-tint p-8 md:p-12">
            <h2 className="text-h3 font-extrabold text-brand">Value to project owners</h2>
            <p className="mt-4 text-lg">Improved accountability, early identification of deficiencies, independent evidence to support payment decisions and better protection of public and private investments.</p>
          </div>
          <div data-reveal className="flex gap-4 rounded-card bg-white p-8 md:p-12">
            <Info aria-hidden className="mt-1 size-6 shrink-0 text-brand" />
            <div>
              <h2 className="text-h3 font-extrabold text-ink">Our role</h2>
              <p className="mt-4">Our technical assessments support informed decisions and do not replace statutory authorities, designers or appointed certifying professionals.</p>
              <p className="mt-3">Independent verification is kept separate from work performed by Engrity-supplied personnel to manage conflicts of interest.</p>
            </div>
          </div>
        </Container>
      </Section>

      <FaqSection faqs={faqs} />
      <CtaBand title="Request independent compliance verification" text="Tell us about your project and what you need verified." ctas={[{ label: "Request Independent Compliance Verification", href }, { label: "Contact Our Team", href: "/contact", variant: "white" }]} />
    </>
  );
}
