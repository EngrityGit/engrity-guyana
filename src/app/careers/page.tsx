import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, ClipboardCheck, GraduationCap, HardHat, HeartPulse, FolderKanban, Cog, BriefcaseBusiness } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from "@/lib/schema";
import type { FAQ } from "@/content/services";
import { vacancies } from "@/data/listings";
import { PageHero } from "@/components/sections/PageHero";
import { IconGrid } from "@/components/sections/ListCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EmptyState } from "@/components/ui/EmptyState";
import { FaqSection } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { formatDate } from "@/lib/utils";

const description =
  "Explore oil & gas, QA/QC, and technical careers at Engrity Guyana. Apply for open vacancies, join our talent network, and access graduate training programs.";

export const metadata: Metadata = buildMetadata({
  title: "Engrity Guyana Careers | Oil & Gas, QA/QC & Tech Jobs",
  absoluteTitle: true,
  description,
  path: "/careers",
  keywords: [
    "jobs in Guyana",
    "oil and gas careers Guyana",
    "QA QC jobs Guyana",
    "inspection jobs Guyana",
    "oil and gas job vacancies Georgetown",
    "engineering graduate jobs Guyana",
    "welding inspector jobs Guyana",
    "NDT technician jobs Guyana",
    "technical training and careers Georgetown",
    "Guyana local content employment",
  ],
});
const crumbs = [{ name: "Careers", path: "/careers" }];
const faqs: FAQ[] = [
  { q: "How do I apply?", a: "Register your profile in our talent network below: add your details, trade or discipline, experience and qualifications, and upload your resume. When vacancies are open they are listed on this page." },
  { q: "Does registering guarantee a job?", a: "No. Registration does not guarantee employment. Profiles are considered for suitable future opportunities." },
  { q: "What is the graduate development initiative?", a: "It is a proposed program designed to help engineering and technical graduates transition into industrial careers through structured training, competency development and potential work placements." },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: "Careers", description, path: "/careers" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        faqSchema(faqs),
      )} />
      <PageHero image="steelCrew" eyebrow="Careers" title="Your Career. Guyana’s Future." lead="Are you looking to build a rewarding career in Guyana’s growing oil and gas, industrial or construction sectors? Engrity connects motivated individuals with technical training, professional development and employment opportunities." crumbs={crumbs} icon={Briefcase} ctas={[{ label: "Register Your Profile", href: "#register" }, { label: "View Vacancies", href: "#vacancies", variant: "outline" }, { label: "Explore Training", href: "/training", variant: "secondary" }]} chips={["Talent network", "Training", "Graduates welcome"]} />

      <IconGrid tone="surface" eyebrow="Career opportunities" title="Where you could work" items={[
        { icon: Cog, text: "Engineering and technical positions" },
        { icon: ClipboardCheck, text: "Quality assurance, quality control, inspection and testing" },
        { icon: HardHat, text: "Skilled trades and construction supervision" },
        { icon: HeartPulse, text: "Health and safety" },
        { icon: FolderKanban, text: "Project administration" },
      ]} />

      <Section>
        <Container>
          <div data-reveal="scale" className="grid items-center gap-8 rounded-[2.25rem] bg-tint p-8 md:p-14 lg:grid-cols-[auto_1fr]">
            <span className="inline-flex size-20 items-center justify-center rounded-3xl bg-white text-brand"><GraduationCap aria-hidden className="size-10" /></span>
            <div>
              <h2 className="text-h2 font-extrabold text-brand">Graduate development initiative</h2>
              <p className="text-lead mt-4 max-w-3xl">Our proposed graduate development initiative is designed to help engineering and technical graduates transition into industrial careers through structured training, competency development and potential work placements.</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="vacancies" tone="surface">
        <Container>
          <SectionHeading eyebrow="Vacancies" title="Current openings" />
          <div className="mt-10">
            {vacancies.length === 0 ? (
              <EmptyState icon={BriefcaseBusiness} title="No vacancies are open right now" text="We do not have any open positions at the moment. Join our talent network below and we will consider your profile for suitable future opportunities." action={<Button href="#register" arrow={false}>Register your profile</Button>} />
            ) : (
              <ul className="grid gap-6 md:grid-cols-2">
                {vacancies.map((v) => (
                  <li key={v.slug} className="flex flex-col justify-between rounded-card bg-white p-7 border border-ink/5 shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-brand-ink">{v.type} · {v.location}</p>
                        {v.urgent && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                            Urgent
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-xl font-extrabold">
                        <Link href={`/careers/${v.slug}`} className="hover:text-brand transition-colors">
                          {v.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-ink/80 text-sm leading-relaxed">{v.summary}</p>
                      <p className="mt-4 text-xs font-semibold text-ink/60">Posted {formatDate(v.posted)}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-3">
                      <Button href={`/careers/${v.slug}`}>View Details & Apply</Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Container>
      </Section>

      <Section id="register">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Join our talent network" title="Build Your Skills. Build Your Career. Build Guyana." description="Register your profile, upload your resume and identify your areas of expertise to be considered for suitable future opportunities. Registration does not guarantee employment." />
          </div>
          <EnquiryForm kind="careers" />
        </Container>
      </Section>

      <FaqSection faqs={faqs} />
      <CtaBand title="Ready to take the next step?" ctas={[{ label: "Register Your Profile", href: "#register" }, { label: "Explore Training", href: "/training", variant: "white" }]} />
    </>
  );
}