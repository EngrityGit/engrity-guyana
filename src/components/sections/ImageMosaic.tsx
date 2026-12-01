import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/data/images";

const tiles: { image: ImageKey; label: string; cls: string }[] = [
  { image: "pipes", label: "Piping & pipelines", cls: "col-span-2 row-span-2 aspect-square md:aspect-auto" },
  { image: "tanks", label: "Tanks & pressure equipment", cls: "aspect-[4/5]" },
  { image: "steelBeams", label: "Structural steel", cls: "aspect-[4/5]" },
  { image: "girders", label: "Fabrication & erection", cls: "col-span-2 aspect-[2/1]" },
];

/** Photo mosaic that shows what the work looks like. Tiles reveal in sequence; images drift slightly on scroll. */
export function ImageMosaic() {
  return (
    <Section>
      <Container>
        <SectionHeading eyebrow="What we work on" title="Inspection that covers the whole asset" description="From pipelines and pressure equipment to structural steel and civil works." />
        <ul data-stagger className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-[repeat(2,minmax(0,1fr))] md:gap-4">
          {tiles.map((t) => (
            <li key={t.label} className={`group relative overflow-hidden rounded-[1.5rem] ${t.cls}`}>
              <Photo name={t.image} sizes="(min-width:768px) 33vw, 50vw" className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-sm font-bold text-ink backdrop-blur">{t.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
