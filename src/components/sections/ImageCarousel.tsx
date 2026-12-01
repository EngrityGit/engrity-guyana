import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/data/images";

type Item = { title: string; text: string; image: ImageKey };

/** Horizontal snap-scrolling image cards ("Our products and services" style). Pure CSS scroll — no JS. */
export function ImageCarousel({ eyebrow, title, items, cta }: { eyebrow?: string; title: string; items: Item[]; cta: { label: string; href: string } }) {
  return (
    <section className="overflow-hidden bg-surface py-16 md:py-24">
      <Container><SectionHeading eyebrow={eyebrow} title={title} /></Container>
      <ul data-lenis-prevent-wheel tabIndex={0} aria-label={title} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(3rem,calc((100vw-1280px)/2+3rem))] focus-visible:outline-offset-[-3px]">
        {items.map((it) => (
          <li key={it.title} className="w-[78vw] max-w-[360px] shrink-0 snap-start sm:w-[340px]">
            <article data-tilt className="group h-full rounded-[1.75rem] bg-white p-3 transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-lift">
              <Photo name={it.image} sizes="360px" className="aspect-[4/4.4] rounded-[1.25rem]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
              <div className="px-3 pt-5 pb-3">
                <h3 className="text-xl font-extrabold text-ink">{it.title}</h3>
                <p className="mt-2 text-[0.97rem]">{it.text}</p>
              </div>
            </article>
          </li>
        ))}
        <li aria-hidden className="w-1 shrink-0" />
      </ul>
      <div className="mt-10 text-center"><Button href={cta.href} variant="outline">{cta.label}</Button></div>
    </section>
  );
}
