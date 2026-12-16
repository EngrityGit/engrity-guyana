import type { Metadata } from "next";
import { ArrowUpRight, Eye, Flag, Gem, Scale, ShieldCheck, TrendingUp, Users, Award } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { IconGrid } from "@/components/sections/ListCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container, Section } from "@/components/ui/Container";
import { Card, IconBadge } from "@/components/ui/Card";
import { Stat } from "@/components/ui/Counter";
import { SectionHeading } from "@/components/ui/Typography";
import { JsonLd } from "@/components/ui/JsonLd";

const title = "About Engrity Guyana | Local QA/QC & Inspection Leader";

const description =
  "Discover Engrity Guyana. We bring 15+ years of Canadian QA/QC and inspection expertise to support Guyana's energy growth, local content, and technical talent.";

export const metadata: Metadata = buildMetadata({
  title,
  absoluteTitle: true,
  description,
  path: "/about",
  keywords: [
    "about Engrity Guyana",
    "QA QC company Guyana",
    "QC companies in Guyana",
    "inspection engineering firm Georgetown",
    "Guyana local content partner QA QC",
    "third party inspection company Guyana",
    "technical services provider Guyana",
    "Engrity Guyana oil and gas",
    "certified inspection agency Guyana",
    "quality assurance company Georgetown Guyana",
  ],
});
const crumbs = [{ name: "About Us", path: "/about" }];
const values = [
  { icon: Award, title: "Quality and technical excellence", text: "High standards in every inspection, assessment and training programme." },
  { icon: Scale, title: "Integrity and transparency", text: "Honest, evidence-based reporting that clients can rely on." },
  { icon: ShieldCheck, title: "Independence and accountability", text: "Clear roles, documented findings and ownership of outcomes." },
  { icon: Gem, title: "Safety and reliability", text: "Work that protects people, assets and investments." },
  { icon: Users, title: "Local workforce empowerment", text: "Developing and deploying qualified Guyanese professionals." },
  { icon: TrendingUp, title: "Continuous improvement", text: "Learning from every project to raise the bar." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ name: title, description, path: "/about", type: "AboutPage" }), breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]))} />
      <PageHero image="oilRig" eyebrow="About us" title="Global Experience. Local Commitment." lead="Engrity Guyana is an initiative of Engrity Group, a Canadian technical services organization established in 2011, specializing in inspection, quality assurance, quality control and industrial project support." crumbs={crumbs} icon={Flag} ctas={[{ label: "Discover Our Services", href: "/inspection" }, { label: "Contact Our Team", href: "/contact", variant: "outline" }]} chips={["Est. 2011", "Canadian experience", "Local commitment"]} />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div data-reveal>
            <h2 className="text-h2 font-extrabold text-brand">Bridging international requirements and local capability</h2>
            <p className="text-lead mt-6">
              Our mission is to bring international technical expertise to Guyana while contributing to the development of local businesses, infrastructure and human capital. We aim to bridge the gap between international industry requirements and local workforce capabilities through inspection, independent compliance verification, practical training and qualified personnel.
            </p>
          </div>
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Stat value={15} suffix="+" label="Years of Canadian industry experience" />
            <Stat value={site.foundedParent} count={false} label="Engrity Group established" />
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <div data-stagger className="grid gap-5 md:grid-cols-2">
            <Card tone="white" tilt>
              <IconBadge icon={Eye} tone="brand" />
              <h2 className="text-h3 mt-6 font-extrabold text-brand">Our vision</h2>
              <p className="mt-3 text-lg">To become Guyana’s trusted partner in technical assurance, construction quality and skilled workforce development.</p>
            </Card>
            <Card tone="white" tilt>
              <IconBadge icon={Flag} tone="brand" />
              <h2 className="text-h3 mt-6 font-extrabold text-brand">Our mission</h2>
              <p className="mt-3 text-lg">To support Guyana’s economic and industrial growth by improving construction quality, promoting compliance, developing local talent and creating meaningful employment opportunities.</p>
            </Card>
          </div>
        </Container>
      </Section>

      <IconGrid eyebrow="Our core values" title="What we stand for" items={values} />

      <Section tone="surface">
        <Container>
          <div data-reveal="scale" className="grid items-center gap-8 rounded-[2.25rem] bg-white p-8 md:p-14 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/engrity-logo.svg" alt="Engrity Group logo" width={120} height={136} className="h-28 w-auto" loading="lazy" />
            <div>
              <SectionHeading title="Part of Engrity Group" description="Engrity Guyana draws on Engrity Group’s Canadian experience in inspection, QA/QC and industrial project support — applied to Guyana’s needs and delivered with a commitment to local workforce development." />
            </div>
            <a href={site.parentUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 self-start rounded-full bg-surface px-6 py-3.5 font-bold text-brand-ink hover:bg-tint lg:self-center">engrity.com <ArrowUpRight aria-hidden className="size-5" /></a>
          </div>
        </Container>
      </Section>

      <CtaBand title="Work with a partner that’s invested in Guyana" ctas={[{ label: "Discover Our Services", href: "/inspection" }, { label: "Contact Our Team", href: "/contact", variant: "white" }]} />
    </>
  );
}
