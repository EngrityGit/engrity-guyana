import type { LucideIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/data/images";

type Cta = { label: string; href: string; variant?: "primary" | "secondary" | "outline" };

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  crumbs: { name: string; path: string }[];
  icon?: LucideIcon;
  ctas?: Cta[];
  chips?: string[];
  image?: ImageKey;
};

/** Hero used by every inner page. The H1 paints immediately (CSS-only entrance) for the best LCP. */
export function PageHero({ eyebrow, title, lead, crumbs, icon: Icon, ctas, chips, image }: Props) {
  return (
    <section className="relative overflow-hidden pt-8 pb-14 md:pt-12 md:pb-20">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <Container>
        <div className="hero-in" style={{ "--d": 0 } as React.CSSProperties}><Breadcrumbs items={crumbs} /></div>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <div className="hero-in" style={{ "--d": 60 } as React.CSSProperties}><Eyebrow>{eyebrow}</Eyebrow></div>
            <h1 className="text-h1 hero-in mt-4 max-w-4xl" style={{ "--d": 120 } as React.CSSProperties}>{title}</h1>
            <p className="text-lead hero-in mt-6 max-w-2xl" style={{ "--d": 200 } as React.CSSProperties}>{lead}</p>
            {ctas && (
              <div className="hero-in mt-9 flex flex-wrap gap-3" style={{ "--d": 280 } as React.CSSProperties}>
                {ctas.map((c) => <Button key={c.href + c.label} href={c.href} variant={c.variant ?? "primary"} size="lg" magnetic>{c.label}</Button>)}
              </div>
            )}
          </div>
          <div aria-hidden className="relative hidden lg:block">
            <div className="hero-in relative mx-auto aspect-[4/4.6] w-full max-w-md rounded-[2.5rem] bg-tint" style={{ "--d": 200 } as React.CSSProperties}>
              {image ? (
                <Photo name={image} priority sizes="448px" className="absolute inset-0 rounded-[2.5rem]" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/brand/engrity-mark.svg" alt="" width={320} height={290} className="absolute top-1/2 left-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 opacity-95" />
              )}
              {Icon && (
                <span className="animate-float absolute -top-5 -right-5 inline-flex size-24 items-center justify-center rounded-3xl bg-white text-brand shadow-lift"><Icon className="size-11" /></span>
              )}
              {chips?.slice(0, 3).map((c, i) => (
                <span key={c} className="animate-float absolute rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-soft" style={{ animationDelay: `${i * 1.2}s`, left: i === 1 ? "auto" : "-8%", right: i === 1 ? "-10%" : "auto", bottom: `${14 + i * 24}%` }}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
