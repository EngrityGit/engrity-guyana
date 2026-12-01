import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";

const stages = [
  { n: "01", t: "Fabrication", d: "Vendor and shop inspection, material and weld verification before equipment leaves the yard." },
  { n: "02", t: "Construction", d: "Surveillance, inspection and testing coordination against drawings, codes and ITPs." },
  { n: "03", t: "Commissioning", d: "Pressure testing, installation verification and completion checks." },
  { n: "04", t: "Operation", d: "In-service inspection, corrosion monitoring and non-conformance follow-up." },
];

/** Project-lifecycle strip: Fabrication → Construction → Commissioning → Operation. */
export function Lifecycle({ title = "Quality at every stage of your project", description = "From fabrication through construction, commissioning and operation." }: { title?: string; description?: string }) {
  return (
    <Section tone="surface">
      <Container>
        <SectionHeading eyebrow="Project lifecycle" title={title} description={description} />
        <ol data-stagger className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((s) => (
            <li key={s.n} className="relative rounded-card bg-white p-7 md:p-8">
              <span className="text-5xl font-extrabold tracking-tight text-tint">{s.n}</span>
              <h3 className="text-h3 mt-3 font-extrabold text-brand">{s.t}</h3>
              <p className="mt-2.5">{s.d}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
