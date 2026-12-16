import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Building2 } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema, graph, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { homeFaqs, marqueeWords, sectors, services, whyEngrity } from "@/content/services";
import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { Card, IconBadge } from "@/components/ui/Card";
import { Marquee } from "@/components/ui/Marquee";
import { ScrubText } from "@/components/ui/ScrubText";
import { Stat } from "@/components/ui/Counter";
import { FaqSection } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { IconGrid } from "@/components/sections/ListCards";
import { Lifecycle } from "@/components/sections/Lifecycle";
import { CtaBand } from "@/components/sections/CtaBand";
import { BlogShowcase } from "@/components/blog/BlogShowcase";
import { HomeHero } from "@/components/sections/HomeHero";
import { ImageMosaic } from "@/components/sections/ImageMosaic";
import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import { SplitFeature } from "@/components/sections/SplitFeature";
import { ImageCarousel } from "@/components/sections/ImageCarousel";
import type { ImageKey } from "@/data/images";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = buildMetadata({
  title: "Engrity Guyana | QA/QC Inspection, Compliance & Staffing",
  absoluteTitle: true,
  description:
    "Guyana's trusted provider of QA/QC, third-party inspection, compliance verification, and certified technical staffing for local oil, gas, and infrastructure.",
  path: "/",
  keywords: [
    "inspection services Guyana",
    "QA QC companies in Guyana",
    "oil and gas inspection Guyana",
    "compliance verification Guyana",
    "skilled technical staffing Guyana",
    "Guyana local content certified staffing",
    "technical training Georgetown Guyana",
    "third party inspection Guyana",
    "NDT inspection services Guyana",
    "quality assurance Georgetown Guyana",
    "shorebase inspection Guyana"
  ]
});

const serviceImages: Record<string, ImageKey> = { inspection: "welding", compliance: "crane", training: "training", staffing: "weldingPost", careers: "steelCrew" };
const sectorImages: Record<string, ImageKey> = { "Oil & gas": "oilRig", Industrial: "pipesPlant", Infrastructure: "crane", Construction: "steelFrame" };
const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function HomePage() {
  const latest = getPosts().slice(0, 3);
  return (
    <>
      <JsonLd data={graph(webPageSchema({ name: "Engrity Guyana", description: site.description, path: "/" }), faqSchema(homeFaqs))} />

      <HomeHero />


      <Marquee items={marqueeWords} />

      {/* INTRO + STATS */}
      <Section>
        <Container>
          <Eyebrow>Engrity Guyana</Eyebrow>
          <ScrubText className="mt-6 max-w-5xl" text="Engrity Guyana is committed to supporting the nation’s growing oil and gas, industrial, infrastructure and construction sectors through professional technical services, international industry practices and local workforce development." />
          <p data-reveal className="text-lead mt-8 max-w-3xl">
            Backed by 15 years of Canadian industry experience, we help organizations protect quality, minimize project risks, improve compliance and build a competent workforce.
          </p>
          <div data-stagger className="mt-14 grid gap-5 md:grid-cols-3">
            <Stat value={15} suffix="+" label="Years of Canadian industry experience" />
            <Stat value={2011} count={false} label="Engrity Group established" />
            <Stat value={4} label="Integrated technical service lines" />
          </div>
        </Container>
      </Section>

      <ImageMosaic />

      <Section id="services" className="pt-0 md:pt-0">
        <Container className="max-w-[1480px]">
          <ServiceShowcase items={services.map((sv) => ({ number: sv.number, title: sv.title, short: sv.short, href: sv.href, image: serviceImages[sv.slug] }))} />
        </Container>
      </Section>


      <Lifecycle />

      <SplitFeature
        label="Why clients choose Engrity"
        title="Protecting quality. Reducing risk. Developing local talent."
        lead="We bring international inspection practice and a genuine commitment to Guyana’s workforce — so your project is checked properly and local people grow with it."
        checks={["Evidence-based findings", "Aligned with ASME, API, AWS, ASTM, ISO", "Inspection, training and staffing in one team", "Local workforce development"]}
        rows={[{ title: "Inspection & Testing", href: "/inspection" }, { title: "Independent Compliance Verification", href: "/compliance" }, { title: "Training & Skilled Staffing", href: "/training" }]}
        image="feature"
        cta={{ label: "Talk to our team", href: "/book-consultation" }}
      />

      <IconGrid eyebrow="Why choose Engrity?" title="Protecting Quality. Reducing Risk. Developing Local Talent." items={whyEngrity} />

      <ImageCarousel eyebrow="Sectors we support" title="Oil & gas, industrial, infrastructure and construction" items={sectors.map((sc) => ({ title: sc.title, text: sc.text, image: sectorImages[sc.title] }))} cta={{ label: "Enquire to speak to a specialist", href: "/book-consultation" }} />

      {/* TWO AUDIENCES */}
      <Section>
        <Container>
          <SectionHeading eyebrow="Get started" title="How can we help you?" />
          <div data-stagger className="mt-12 grid gap-5 md:grid-cols-2">
            <Card tone="tint" tilt className="flex flex-col">
              <IconBadge icon={Building2} />
              <h3 className="text-h3 mt-6 font-extrabold text-brand">For project owners &amp; contractors</h3>
              <p className="mt-3">Request inspection, independent compliance verification, corporate training or qualified personnel.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Button href="/book-inspection" magnetic>Request a Service</Button><Button href="/book-consultation" variant="white" arrow={false}>Book Consultation</Button></div>
            </Card>
            <Card tone="surface" tilt className="flex flex-col">
              <IconBadge icon={Briefcase} />
              <h3 className="text-h3 mt-6 font-extrabold text-brand">For talent &amp; graduates</h3>
              <p className="mt-3">Join our talent network, explore training and build your career in Guyana’s industrial sectors.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Button href="/careers" magnetic>Explore Careers</Button><Button href="/training" variant="white" arrow={false}>Explore Training</Button></div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* LATEST INSIGHTS */}
      {latest.length > 0 && (
        <Section tone="surface">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Insights" title="News, views and everything else" />
              <Button href="/blog" variant="outline">All articles</Button>
            </div>
            <div className="mt-12"><BlogShowcase posts={latest} /></div>
          </Container>
        </Section>
      )}

      <FaqSection faqs={homeFaqs} />

      <CtaBand image="georgetown" tagline="Protecting Quality. Reducing Risk. Developing Local Talent." title="Let’s build Guyana together" text="Tell us about your project, your team or your career goals — we’ll take it from there." ctas={[{ label: "Book an Inspection", href: "/book-inspection" }, { label: "Book a Consultation", href: "/book-consultation", variant: "white" }]} />
    </>
  );
}
