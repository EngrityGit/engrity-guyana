import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, MessagesSquare } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { contactTopics } from "@/lib/forms";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CheckList } from "@/components/ui/CheckList";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Section } from "@/components/ui/Container";

const description =
  "Contact Engrity in Georgetown for QA/QC and inspection quotes, compliance verification, corporate training, or skilled technical staffing across Guyana.";

export const metadata: Metadata = buildMetadata({
  title: "Contact Engrity Guyana | Inspection & QA/QC Quotes",
  absoluteTitle: true,
  description,
  path: "/contact",
  keywords: [
    "contact Engrity Guyana",
    "inspection quotation Guyana",
    "QA QC quote Guyana",
    "request a proposal Guyana",
    "hire inspectors Guyana",
    "oil and gas inspection quote Guyana",
    "technical staffing inquiry Georgetown",
    "compliance verification quote Guyana",
    "corporate technical training Guyana",
    "inspection services contact Georgetown"
  ],
});
const crumbs = [{ name: "Contact Us", path: "/contact" }];

export default function ContactPage() {
  const { contact } = site;
  const details = [
    contact.email && { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: Phone, label: "Telephone", value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, "")}` },
    contact.whatsapp && { icon: MessageCircle, label: "WhatsApp", value: `+${contact.whatsapp}`, href: `https://wa.me/${contact.whatsapp}` },
    contact.address && { icon: MapPin, label: "Office", value: contact.address },
    contact.hours && { icon: Clock, label: "Business hours", value: contact.hours },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string }[];

  return (
    <>
      <JsonLd data={graph(webPageSchema({ name: "Contact Engrity Guyana", description, path: "/contact", type: "ContactPage" }), breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]))} />
      <PageHero image="georgetown" eyebrow="Contact us" title="Let’s Build Guyana Together" lead="Whether you require independent inspection, construction compliance verification, technical training or qualified personnel, Engrity Guyana is ready to discuss your requirements." crumbs={crumbs} icon={MessagesSquare} ctas={[{ label: "Book a Consultation", href: "/book-consultation" }, { label: "Book an Inspection", href: "/book-inspection", variant: "outline" }]} chips={["Quotes", "Proposals", "Partnerships"]} />

      <Section className="pt-4 md:pt-8">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <aside className="space-y-5">
            <div data-reveal className="rounded-card bg-tint p-8">
              <h2 className="text-h3 font-extrabold text-brand">How can we help you?</h2>
              <div className="mt-5"><CheckList items={contactTopics} /></div>
            </div>
            <div data-reveal className="rounded-card bg-surface p-8">
              <h2 className="text-h3 font-extrabold text-brand">Engrity Guyana</h2>
              <p className="mt-1 font-semibold">International Expertise. Local Commitment.</p>
              {details.length > 0 ? (
                <ul className="mt-5 space-y-4">
                  {details.map((d) => (
                    <li key={d.label} className="flex gap-3">
                      <d.icon aria-hidden className="mt-1 size-5 shrink-0 text-brand" />
                      <div><p className="text-sm font-bold text-ink/80">{d.label}</p>{d.href ? <a href={d.href} className="font-semibold text-brand-ink hover:underline">{d.value}</a> : <p className="font-semibold">{d.value}</p>}</div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4">Use the form to reach our team — we respond to every request.</p>
              )}
            </div>
          </aside>
          <div id="enquire"><EnquiryForm kind="contact" /></div>
        </Container>
      </Section>

      <CtaBand title="Prefer to talk it through?" text="Book a consultation and tell us what you are working on." ctas={[{ label: "Book a Consultation", href: "/book-consultation" }, { label: "Request a Proposal", href: "/book-inspection", variant: "white" }]} />
    </>
  );
}
