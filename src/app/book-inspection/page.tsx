import type { Metadata } from "next";
import { ClipboardCheck } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, serviceSchema, webPageSchema } from "@/lib/schema";
import { BookingLayout } from "@/components/sections/BookingLayout";
import { JsonLd } from "@/components/ui/JsonLd";

const description =
  "Book certified inspection services in Guyana. Fast online quotations for welding, NDT, coatings, structural, electrical, and QA/QC turnover verification.";

export const metadata: Metadata = buildMetadata({
  title: "Book an Inspection in Guyana | QA/QC & NDT | Engrity",
  absoluteTitle: true,
  description,
  path: "/book-inspection",
  keywords: [
    "book inspection Guyana",
    "inspection quotation Guyana",
    "request NDT inspection Guyana",
    "QA/QC inspector Guyana",
    "welding inspection Guyana",
    "pressure vessel inspection Guyana",
    "coatings inspector Georgetown Guyana",
    "electrical inspection Guyana",
    "turnover verification services Guyana",
    "third party inspection booking Guyana",
  ],
});
const crumbs = [{ name: "Inspection & Testing", path: "/inspection" }, { name: "Book an Inspection", path: "/book-inspection" }];

export default function BookInspectionPage() {
  return (
    <>
      <JsonLd data={graph(
        webPageSchema({ name: "Book an Inspection", description, path: "/book-inspection" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
        serviceSchema({ name: "Inspection booking", description, path: "/book-inspection", serviceType: "Inspection and testing" }),
      )} />
      <BookingLayout image="weldingPost"
        kind="inspection" eyebrow="Book an inspection" icon={ClipboardCheck} crumbs={crumbs}
        title="Book an Inspection"
        lead="Tell us what needs to be inspected, where and when. Our team will review your scope and come back with availability, requirements and next steps."
        chips={["Welding & piping", "NDT", "QA/QC"]}
        steps={[
          { t: "Submit your request", d: "Share the type of inspection, location and timing." },
          { t: "Scope review", d: "We review documents, codes and requirements, and may ask follow-up questions." },
          { t: "Confirmation", d: "We confirm scope, availability and a quotation or proposal." },
        ]}
        includeTitle="Helpful to include"
        include={["Site or project location and access details", "Applicable codes, standards or specifications", "Drawings, ITPs or procedures (we may request these after you submit)", "Quantities, timeline and any shutdown windows", "A named on-site contact"]}
      />
    </>
  );
}
