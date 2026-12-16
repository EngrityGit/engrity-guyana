import type { Metadata } from "next";
import { BookOpen, CalendarClock, GraduationCap, HardHat, Building2, Wrench, Ruler, FileText, Layers, ScanSearch, ShieldAlert, ClipboardList } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from "@/lib/schema";
import type { FAQ } from "@/content/services";
import { trainingIntakes } from "@/data/listings";
import { PageHero } from "@/components/sections/PageHero";
import { IconGrid } from "@/components/sections/ListCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EmptyState } from "@/components/ui/EmptyState";
import { FaqSection } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
const description =
  "Practical technical training in Guyana by Engrity: certified courses in QC, welding inspection, NDT, and quality management for local workforce upskilling.";

export const metadata: Metadata = buildMetadata({
  title: "Technical Training in Guyana | QC, Welding & NDT | Engrity",
  absoluteTitle: true,
  description,
  path: "/training",
  keywords: [
    "technical training Guyana",
    "welding inspection training Guyana",
    "NDT training Georgetown Guyana",
    "QC training courses Guyana",
    "corporate technical training Guyana",
    "Guyana local content training programs",
    "oil and gas technical courses Guyana",
    "QA QC certification Guyana",
    "construction quality management training Guyana",
    "industrial quality training Georgetown",
  ],
});
const crumbs = [{ name: "Technical Training", path: "/training" }];
const faqs: FAQ[] = [
  { q: "Who should attend Engrity training?", a: "Engineering and technical institute graduates, welders, skilled tradespeople, construction supervisors, quality control personnel and individuals seeking industrial career opportunities." },
  { q: "Can training be customized for our company?", a: "Yes. We develop customized corporate programs based on the operational requirements of industrial companies, construction contractors and project owners." },
  { q: "When are the next courses?", a: "Intake dates are published on this page as soon as they are confirmed. Send a training inquiry and we will let you know when a suitable course is scheduled." },
];
const programs = [
  { icon: ScanSearch, text: "Quality control and welding inspection fundamentals" },
  { icon: Layers, text: "Non-destructive testing awareness" },
  { icon: Building2, text: "Civil, structural, piping and mechanical inspection" },
  { icon: Ruler, text: "Engineering drawing interpretation" },
  { icon: HardHat, text: "Construction quality management and supervision" },
  { icon: ClipboardList, text: "Inspection and Test Plan development" },
  { icon: FileText, text: "Technical documentation, reporting and turnover" },
  { icon: ShieldAlert, text: "Industrial safety awareness" },
];

export default function TrainingPage() {
  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: "Technical Training", description, path: "/training" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        serviceSchema({ name: "Technical Training", description, path: "/training", serviceType: "Technical and industrial training" }),
        faqSchema(faqs),
      )} />
      <PageHero image="training" eyebrow="Technical Training" title="Developing Guyana’s Next Generation of Technical Professionals" lead="Engrity Guyana is committed to developing local technical capabilities through practical, industry-focused training designed to prepare individuals for real-world construction and industrial environments." crumbs={crumbs} icon={GraduationCap} ctas={[{ label: "Explore Training Programs", href: "#programs" }, { label: "Request Corporate Training", href: "#enquire", variant: "outline" }]} chips={["Practical", "Industry-focused", "Workplace-ready"]} />

      <div id="programs" />
      <IconGrid tone="surface" eyebrow="Technical training programs" title="What you can learn" cols={4} items={programs} />

      <Section>
        <Container className="grid gap-5 lg:grid-cols-2">
          <div data-reveal className="rounded-card bg-surface p-8 md:p-12">
            <BookOpen aria-hidden className="size-9 text-brand" />
            <h2 className="text-h3 mt-5 font-extrabold text-brand">Who should attend?</h2>
            <p className="mt-4 text-lg">Engineering and technical institute graduates, welders, skilled tradespeople, construction supervisors, quality control personnel and individuals seeking industrial career opportunities.</p>
          </div>
          <div data-reveal className="rounded-card bg-tint p-8 md:p-12">
            <Wrench aria-hidden className="size-9 text-brand" />
            <h2 className="text-h3 mt-5 font-extrabold text-brand">Corporate training solutions</h2>
            <p className="mt-4 text-lg">We develop customized training programs based on the operational requirements of industrial companies, construction contractors and project owners. Our approach focuses on practical knowledge, industry requirements, competency development and workplace readiness.</p>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <SectionHeading eyebrow="Upcoming intakes" title="Scheduled courses" />
          <div className="mt-10">
            {trainingIntakes.length === 0 ? (
              <EmptyState icon={CalendarClock} title="No courses are scheduled right now" text="New intake dates will be listed here as soon as they are confirmed. Send a training inquiry and we will let you know when a suitable course opens." action={<Button href="#enquire" arrow={false}>Send a training inquiry</Button>} />
            ) : (
              <ul className="grid gap-4 md:grid-cols-2">
                {trainingIntakes.map((t) => (
                  <li key={t.title + t.date} className="rounded-card bg-white p-7">
                    <p className="text-sm font-bold text-brand-ink">{t.date} · {t.location}</p>
                    <h3 className="mt-1 text-xl font-extrabold">{t.title}</h3>
                    <p className="mt-2">{t.summary}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Container>
      </Section>

      <Section id="enquire">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Training inquiry" title="Learn. Develop. Succeed." description="Tell us which course you are interested in, how many participants and your preferred timing." />
          </div>
          <EnquiryForm kind="training" />
        </Container>
      </Section>

      <FaqSection faqs={faqs} />
      <CtaBand title="Build skills that build Guyana" ctas={[{ label: "Explore Careers", href: "/careers" }, { label: "Book a Consultation", href: "/book-consultation", variant: "white" }]} />
    </>
  );
}
