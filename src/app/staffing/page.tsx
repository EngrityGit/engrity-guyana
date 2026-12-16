import type { Metadata } from "next";
import { HardHat, Handshake, Users, Wrench, Briefcase } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, serviceSchema, webPageSchema } from "@/lib/schema";
import type { FAQ } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { ListCards } from "@/components/sections/ListCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FaqSection } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { CheckList } from "@/components/ui/CheckList";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";

const description =
  "Skilled technical staffing in Guyana by Engrity. Pre-vetted engineers, QA/QC inspectors, NDT personnel, HSE, and certified trades for local energy projects.";

export const metadata: Metadata = buildMetadata({
  title: "Skilled Technical & Trades Staffing in Guyana | Engrity",
  absoluteTitle: true,
  description,
  path: "/staffing",
  keywords: [
    "technical staffing Guyana",
    "skilled trades recruitment Guyana",
    "QA QC inspectors Guyana",
    "oil and gas staffing Georgetown",
    "welders and pipefitters Guyana",
    "local content workforce Guyana",
    "engineering recruitment agency Guyana",
    "contract technical staffing Guyana",
    "NDT technicians hire Guyana",
    "shorebase labor supply Guyana",
  ],
});
const crumbs = [{ name: "Skilled Staffing", path: "/staffing" }];
const faqs: FAQ[] = [
  { q: "What kinds of staffing do you offer?", a: "Temporary and long-term contract staffing, permanent recruitment, shutdown and turnaround staffing, technical competency screening, credential verification and workforce mobilization." },
  { q: "How do you assess candidates?", a: "Our technical background allows us to understand project-specific competency requirements and assess candidates beyond their resumes, including technical competency screening and credential verification." },
  { q: "Do you prioritize local talent?", a: "Yes. We prioritize the development and deployment of qualified Guyanese professionals and skilled workers, helping employers build sustainable local workforce capabilities." },
  { q: "How do I request personnel?", a: "Complete the staffing request form below with the role, headcount, qualifications, location, duration and start date, and we will respond with next steps." },
];

export default function StaffingPage() {
  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: "Skilled Staffing", description, path: "/staffing" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        serviceSchema({ name: "Skilled Staffing", description, path: "/staffing", serviceType: "Technical and skilled trades staffing" }),
        faqSchema(faqs),
      )} />
      <PageHero image="weldingPost" eyebrow="Skilled Staffing" title="The Right People. The Right Skills. The Right Time." lead="Engrity Guyana helps industrial and construction companies access qualified technical professionals and skilled tradespeople. Our technical background allows us to understand project-specific competency requirements and assess candidates beyond their resumes." crumbs={crumbs} icon={Users} ctas={[{ label: "Request Skilled Personnel", href: "#request" }, { label: "Submit Your Resume", href: "/careers#register", variant: "outline" }]} chips={["Screened", "Verified", "Local talent"]} />

      <ListCards tone="surface" eyebrow="Who we place" title="Technical professionals and skilled trades" columns={2} groups={[
        { title: "Technical & professional staffing", icon: Briefcase, items: ["Mechanical, civil and electrical engineers", "QA/QC managers, coordinators and inspectors", "NDT technicians and coating inspectors", "HSE professionals and construction supervisors", "Project coordinators, planners and document controllers", "Commissioning and turnover personnel"] },
        { title: "Skilled trades staffing", icon: Wrench, items: ["Welders, pipefitters and structural steel fitters", "Electricians and instrumentation technicians", "Mechanical technicians and millwrights", "Riggers, equipment operators and civil construction personnel"] },
      ]} />

      <Section>
        <Container className="grid gap-5 lg:grid-cols-2">
          <div data-reveal className="rounded-card bg-surface p-8 md:p-12">
            <HardHat aria-hidden className="size-9 text-brand" />
            <h2 className="text-h3 mt-5 font-extrabold text-brand">Our staffing solutions</h2>
            <div className="mt-5"><CheckList items={["Temporary and long-term contract staffing", "Permanent recruitment", "Shutdown and turnaround staffing", "Technical competency screening", "Credential verification", "Workforce mobilization"]} /></div>
          </div>
          <div data-reveal className="rounded-card bg-tint p-8 md:p-12">
            <Handshake aria-hidden className="size-9 text-brand" />
            <h2 className="text-h3 mt-5 font-extrabold text-brand">Our commitment to local talent</h2>
            <p className="mt-4 text-lg">We prioritize the development and deployment of qualified Guyanese professionals and skilled workers, helping employers build sustainable local workforce capabilities.</p>
          </div>
        </Container>
      </Section>

      <Section id="request" tone="surface">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading eyebrow="Staffing request" title="Request skilled personnel" description="Tell us the role, headcount, qualifications, location, duration and start date. We will respond with next steps." />
          <EnquiryForm kind="staffing" />
        </Container>
      </Section>

      <FaqSection faqs={faqs} />
      <CtaBand title="Looking for work instead?" text="Join our talent network and be considered for suitable future opportunities." ctas={[{ label: "Submit Your Resume", href: "/careers#register" }, { label: "Explore Training", href: "/training", variant: "white" }]} />
    </>
  );
}
