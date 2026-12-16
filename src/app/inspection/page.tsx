import type { Metadata } from "next";
import { Factory, HardHat, ClipboardList, ScanSearch } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from "@/lib/schema";
import type { FAQ } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { ListCards } from "@/components/sections/ListCards";
import { Lifecycle } from "@/components/sections/Lifecycle";
import { InspectionShowcase } from "@/components/sections/InspectionShowcase";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Section } from "@/components/ui/Container";
import { standards } from "@/content/services";

const description =
  "Certified inspection and testing in Guyana: QA/QC, welding, NDT, piping, structural, and API inspections for local energy and infrastructure projects.";

export const metadata: Metadata = buildMetadata({
  title: "Inspection & Testing in Guyana | QA/QC & NDT | Engrity",
  absoluteTitle: true,
  description,
  path: "/inspection",
  keywords: [
    "inspection services Guyana",
    "NDT Guyana",
    "welding inspection Guyana",
    "third party inspection Georgetown",
    "QA QC inspection Guyana",
    "API 510 570 inspection Guyana",
    "structural steel inspection Demerara",
    "shorebase inspection Guyana",
    "pipeline inspection Guyana",
  ],
});
const crumbs = [{ name: "Inspection & Testing", path: "/inspection" }];
const faqs: FAQ[] = [
  { q: "What types of inspection does Engrity Guyana provide?", a: "Oil & gas inspection (welding, piping, pipelines, pressure vessels, storage tanks, NDT, coatings and corrosion, hydrostatic testing, vendor and in-service inspection), industrial and construction inspection, and project quality management including QA/QC support, resident inspectors and Inspection and Test Plans." },
  { q: "Which codes and standards do you work to?", a: "Services are aligned with applicable ASME, API, AWS, ASTM, ISO and project-specific requirements, subject to relevant qualifications and authorizations." },
  { q: "At what project stage can inspection start?", a: "At any stage — from fabrication through construction, commissioning and operation. Earlier involvement helps identify deficiencies sooner and minimize rework." },
  { q: "How do I book an inspection?", a: "Use the Book an Inspection form to share your scope, location and timing. We will review the details and get back to you with next steps." },
];

export default function InspectionPage() {
  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: "Inspection & Testing", description, path: "/inspection" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        serviceSchema({ name: "Inspection & Testing", description, path: "/inspection", serviceType: "Quality assurance and technical inspection" }),
        faqSchema(faqs),
      )} />
      <PageHero image="welding" eyebrow="Inspection & Testing" title="Ensuring Quality at Every Stage of Your Project" lead="Engrity Guyana provides inspection and quality assurance solutions for oil and gas, industrial and construction projects, from fabrication through construction, commissioning and operation. We help owners, engineering companies and contractors identify deficiencies, minimize rework and verify compliance with applicable requirements." crumbs={crumbs} icon={ScanSearch} ctas={[{ label: "Request Inspection Services", href: "/book-inspection" }, { label: "Book a Consultation", href: "/book-consultation", variant: "outline" }]} chips={["NDT", "Welding & piping", "QA/QC"]} />

      <InspectionShowcase />

      <ListCards eyebrow="What we inspect" title="Inspection services for every scope" tone="surface" groups={[
        { title: "Oil & gas inspection", icon: Factory, items: ["Welding, piping and pipeline inspection", "Pressure vessel and storage tank inspection", "Non-destructive testing (NDT)", "Protective coating and corrosion inspection", "Hydrostatic and pressure testing inspection", "Vendor, third-party and in-service inspection"] },
        { title: "Industrial & construction inspection", icon: HardHat, items: ["Structural steel fabrication and erection inspection", "Civil and concrete inspection; geotechnical and material testing coordination", "Mechanical, electrical and instrumentation inspection", "Equipment installation verification and turnover documentation review"] },
        { title: "Project quality management", icon: ClipboardList, items: ["QA/QC support, resident inspectors and Inspection and Test Plans (ITPs)", "Quality audits, surveillance and non-conformance management", "Construction completion and turnover verification"] },
      ]} />

      <Lifecycle />

      <Section>
        <Container>
          <div data-reveal className="rounded-card bg-tint p-8 md:p-12">
            <h2 className="text-h3 font-extrabold text-brand">Standards &amp; qualifications</h2>
            <p className="mt-3 max-w-3xl text-lg">Services are aligned with applicable ASME, API, AWS, ASTM, ISO and project-specific requirements, subject to relevant qualifications and authorizations.</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {standards.map((s) => <li key={s} className="rounded-full bg-white px-5 py-2 font-bold text-ink">{s}</li>)}
            </ul>
          </div>
        </Container>
      </Section>

      <FaqSection faqs={faqs} />
      <CtaBand title="Request inspection services" text="Share your scope and timeline and our team will respond with next steps." ctas={[{ label: "Request Inspection Services", href: "/book-inspection" }, { label: "Book a Consultation", href: "/book-consultation", variant: "white" }]} />
    </>
  );
}
