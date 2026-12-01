import type { Metadata } from "next";
import { CalendarCheck } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { BookingLayout } from "@/components/sections/BookingLayout";
import { JsonLd } from "@/components/ui/JsonLd";

const description = "Book a consultation with Engrity Guyana to discuss inspection, independent compliance verification, technical training, staffing or partnerships. Choose a preferred date, time and meeting format.";
export const metadata: Metadata = buildMetadata({
  title: "Book a Consultation | Engrity Guyana",
  absoluteTitle: true, description, path: "/book-consultation",
  keywords: ["book consultation Guyana", "technical consultation Guyana", "compliance verification consultation", "training consultation Guyana"],
});
const crumbs = [{ name: "Contact Us", path: "/contact" }, { name: "Book a Consultation", path: "/book-consultation" }];

export default function BookConsultationPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ name: "Book a Consultation", description, path: "/book-consultation" }), breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]))} />
      <BookingLayout image="steelFrame"
        kind="consultation" eyebrow="Book a consultation" icon={CalendarCheck} crumbs={crumbs}
        title="Book a Consultation"
        lead="Not sure which service fits? Choose a topic and a convenient time. We will confirm the meeting and help you define the right scope."
        chips={["Inspection", "Verification", "Training"]}
        steps={[
          { t: "Choose a topic and time", d: "Pick what you want to discuss and your preferred date, time and format." },
          { t: "We confirm", d: "A member of our team contacts you to confirm the meeting." },
          { t: "We talk it through", d: "We discuss your requirements and agree the best next step." },
        ]}
        includeTitle="Popular topics"
        include={["Inspection quotations", "Government or infrastructure projects", "Independent compliance verification", "Corporate technical training", "Hiring qualified technical personnel", "Business partnerships"]}
      />
    </>
  );
}
