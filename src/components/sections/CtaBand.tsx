import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/data/images";

type Cta = { label: string; href: string; variant?: "primary" | "secondary" | "outline" | "white" | "glass" };

/** Closing call-to-action. With `image`, renders as a dark photo banner with glass buttons. */
export function CtaBand({ title, text, ctas, tagline, image }: { title: string; text?: string; ctas: Cta[]; tagline?: string; image?: ImageKey }) {
  return (
    <Section className="pt-6 md:pt-10">
      <Container>
        <div data-reveal="scale" className={`relative isolate overflow-hidden rounded-[2.25rem] px-6 py-14 text-center md:px-16 md:py-24 ${image ? "bg-[#0b1220]" : "bg-tint"}`}>
          {image ? (
            <>
              <Photo name={image} sizes="1280px" className="absolute inset-0 -z-20" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_18_43/0.6),rgb(6_18_43/0.82))]" />
            </>
          ) : (
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
          )}
          <div className="relative">
            {tagline && <p className={`text-sm font-extrabold uppercase tracking-[0.16em] ${image ? "text-white/80" : "text-brand-ink"}`}>{tagline}</p>}
            <h2 className={`text-h2 mx-auto mt-3 max-w-3xl font-extrabold ${image ? "text-white" : "text-brand"}`}>{title}</h2>
            {text && <p className={`text-lead mx-auto mt-5 max-w-2xl ${image ? "!text-white/85" : ""}`}>{text}</p>}
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {ctas.map((c, i) => <Button key={c.href + c.label} href={c.href} size="lg" magnetic variant={image ? (i === 0 ? "primary" : "glass") : (c.variant ?? "primary")}>{c.label}</Button>)}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
