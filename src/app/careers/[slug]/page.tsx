import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Calendar,
  Clock,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Building2,
  TrendingUp,
  ArrowLeft,
} from "lucide-react";
import { vacancies, type Vacancy } from "@/data/listings";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { abs, site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { formatDate } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return vacancies.map((v) => ({
    slug: v.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const vacancy = vacancies.find((v) => v.slug === slug);

  if (!vacancy) return {};

  const title = `${vacancy.title} | Careers at Engrity Guyana`;
  const description = `${vacancy.summary} Location: ${vacancy.location}. Apply now with Engrity Group Guyana.`;
  const url = abs(`/careers/${vacancy.slug}`);

  return {
    ...buildMetadata({
      title,
      description,
      path: `/careers/${vacancy.slug}`,
      keywords: [
        vacancy.title,
        "Guyana jobs",
        "jobs in Georgetown Guyana",
        "oil and gas jobs Guyana",
        vacancy.discipline,
        ...(vacancy.tags || []),
      ],
    }),
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: [
        {
          url: abs("/images/og-careers.jpg"), // or standard site ogImage
          width: 1200,
          height: 630,
          alt: `${vacancy.title} - Engrity Guyana`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}

/** Google for Jobs Schema generator */
function buildJobPostingSchema(vacancy: Vacancy) {
  const employmentTypeMap: Record<Vacancy["type"], string> = {
    "Full-time": "FULL_TIME",
    "Part-time": "PART_TIME",
    Contract: "CONTRACTOR",
    Internship: "INTERN",
  };

  const htmlDescription = `
    <p>${vacancy.description}</p>
    <h3>Key Responsibilities</h3>
    ${vacancy.responsibilities
      .map(
        (r) =>
          `<h4>${r.category}</h4><ul>${r.items.map((i) => `<li>${i}</li>`).join("")}</ul>`
      )
      .join("")}
    <h3>Qualifications & Experience</h3>
    <ul>${vacancy.qualifications.map((q) => `<li>${q}</li>`).join("")}</ul>
    ${vacancy.growthOpportunity ? `<h3>Career Growth</h3><p>${vacancy.growthOpportunity}</p>` : ""}
  `.trim();

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: vacancy.title,
    description: htmlDescription,
    datePosted: vacancy.posted,
    validThrough: vacancy.expires ? `${vacancy.expires}T23:59:59Z` : undefined,
    employmentType: employmentTypeMap[vacancy.type] || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Engrity Group Inc.",
      sameAs: abs("/"),
      logo: abs("/images/logo.png"),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Georgetown",
        addressRegion: "Demerara-Mahaica",
        addressCountry: "GY",
      },
    },
    ...(vacancy.salary
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "USD",
            value: {
              "@type": "QuantitativeValue",
              value: vacancy.salary,
              unitText: "MONTH",
            },
          },
        }
      : {}),
  };
}

export default async function VacancyDetailPage({ params }: Props) {
  const { slug } = await params;
  const vacancy = vacancies.find((v) => v.slug === slug);

  if (!vacancy) {
    notFound();
  }

  const crumbs = [
    { name: "Careers", path: "/careers" },
    { name: vacancy.title, path: `/careers/${vacancy.slug}` },
  ];

  return (
    <>
      {/* Search Engine Schemas: Breadcrumb + WebPage + Google JobPosting */}
      <JsonLd
        data={graph(
          webPageSchema({
            name: `${vacancy.title} - Careers at Engrity Guyana`,
            description: vacancy.summary,
            path: `/careers/${vacancy.slug}`,
          }),
          breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
          buildJobPostingSchema(vacancy)
        )}
      />

      <PageHero
        image="steelCrew"
        eyebrow="Open Position"
        title={vacancy.title}
        lead={vacancy.summary}
        crumbs={crumbs}
        icon={Briefcase}
        ctas={[
          { label: "Apply for this Role", href: "#apply" },
          { label: "Back to Careers", href: "/careers#vacancies", variant: "outline" },
        ]}
        chips={[
          vacancy.type,
          vacancy.location,
          vacancy.urgent ? "Urgent Hire" : "",
        ].filter(Boolean)}
      />

      <Section className="pt-6 md:pt-10">
        <Container className="grid gap-10 lg:grid-cols-[1.8fr_1fr] lg:gap-14">
          {/* Main Job Content */}
          <div className="space-y-10">
            <div>
              <Link
                href="/careers#vacancies"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
              >
                <ArrowLeft className="size-4" /> Back to all vacancies
              </Link>
            </div>

            {vacancy.urgent && (
              <div className="flex items-center gap-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 px-5 py-4 text-amber-800">
                <AlertCircle className="size-5 shrink-0 text-amber-600" />
                <p className="text-sm font-medium">
                  <strong>Urgent Requirement:</strong> Applications are being reviewed immediately. Candidates with relevant experience are encouraged to apply right away.
                </p>
              </div>
            )}

            {/* Description */}
            <div className="space-y-4">
              <h2 className="text-h3 font-extrabold text-brand">About the Role</h2>
              <p className="text-lead text-ink/90 leading-relaxed">
                {vacancy.description}
              </p>
            </div>

            {/* Responsibilities */}
            <div className="space-y-6">
              <h2 className="text-h3 font-extrabold text-brand">Key Responsibilities</h2>
              <div className="space-y-6">
                {vacancy.responsibilities.map((group, idx) => (
                  <div key={idx} className="rounded-card bg-surface p-6">
                    <h3 className="text-lg font-bold text-ink mb-3">{group.category}</h3>
                    <ul className="space-y-2.5">
                      {group.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="size-5 shrink-0 text-brand mt-0.5" />
                          <span className="text-sm md:text-base leading-relaxed text-ink/80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Qualifications */}
            <div className="space-y-4">
              <h2 className="text-h3 font-extrabold text-brand">Qualifications & Experience</h2>
              <ul className="space-y-3">
                {vacancy.qualifications.map((q, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 shrink-0 text-brand mt-0.5" />
                    <span className="text-sm md:text-base leading-relaxed text-ink/80">{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Growth */}
            {vacancy.growthOpportunity && (
              <div className="rounded-card bg-tint p-7 border border-brand/10">
                <div className="flex items-center gap-3 text-brand">
                  <TrendingUp className="size-6" />
                  <h3 className="text-xl font-bold">Career Growth Opportunity</h3>
                </div>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-ink/90">
                  {vacancy.growthOpportunity}
                </p>
              </div>
            )}

            {/* About Engrity */}
            {vacancy.about && (
              <div className="space-y-4 pt-4 border-t border-ink/10">
                <div className="flex items-center gap-3 text-brand">
                  <Building2 className="size-6" />
                  <h3 className="text-xl font-bold">About Engrity Group</h3>
                </div>
                <p className="text-sm md:text-base leading-relaxed text-ink/80">
                  {vacancy.about}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar / Overview Card */}
          <aside className="space-y-6">
            <div className="sticky top-24 rounded-card bg-surface p-7 border border-ink/10 space-y-6 shadow-sm">
              <h3 className="text-xl font-bold text-brand">Job Overview</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Briefcase className="size-5 shrink-0 text-brand mt-0.5" />
                  <div>
                    <span className="font-semibold block text-ink/70">Discipline</span>
                    <span className="font-bold text-ink">{vacancy.discipline}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="size-5 shrink-0 text-brand mt-0.5" />
                  <div>
                    <span className="font-semibold block text-ink/70">Employment Type</span>
                    <span className="font-bold text-ink">{vacancy.type}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="size-5 shrink-0 text-brand mt-0.5" />
                  <div>
                    <span className="font-semibold block text-ink/70">Location</span>
                    <span className="font-bold text-ink">{vacancy.location}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Calendar className="size-5 shrink-0 text-brand mt-0.5" />
                  <div>
                    <span className="font-semibold block text-ink/70">Date Posted</span>
                    <span className="font-bold text-ink">{formatDate(vacancy.posted)}</span>
                  </div>
                </li>
                {vacancy.expires && (
                  <li className="flex items-start gap-3">
                    <Calendar className="size-5 shrink-0 text-brand mt-0.5" />
                    <div>
                      <span className="font-semibold block text-ink/70">Application Deadline</span>
                      <span className="font-bold text-ink">{formatDate(vacancy.expires)}</span>
                    </div>
                  </li>
                )}
                {vacancy.salary && (
                  <li className="flex items-start gap-3">
                    <DollarSign className="size-5 shrink-0 text-brand mt-0.5" />
                    <div>
                      <span className="font-semibold block text-ink/70">Compensation</span>
                      <span className="font-bold text-ink">{vacancy.salary}</span>
                    </div>
                  </li>
                )}
              </ul>

              <div className="pt-4 border-t border-ink/10">
                <Button href="#apply" className="w-full justify-center">
                  Apply for this position
                </Button>
              </div>
            </div>
          </aside>
        </Container>
      </Section>

      {/* Application Form Section */}
<Section id="apply" tone="surface">
  <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
    <div>
      <SectionHeading
        eyebrow="Direct Application"
        title={`Apply for ${vacancy.title}`}
        description="Submit your application and resume directly to our recruitment team."
      />
    </div>
    {/* Passes the job title so it displays on the form and routes to Google SMTP */}
    <EnquiryForm kind="careers" jobTitle={vacancy.title} />
  </Container>
</Section>

      <CtaBand
        title="Looking for something else?"
        text="Join our general talent network or explore technical training programs."
        ctas={[
          { label: "View All Vacancies", href: "/careers#vacancies" },
          { label: "Explore Training", href: "/training", variant: "white" },
        ]}
      />
    </>
  );
}