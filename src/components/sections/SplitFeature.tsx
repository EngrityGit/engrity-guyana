import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { ImageKey } from "@/data/images";

type Props = {
  label: string;
  title: string;
  lead: string;
  checks: string[];
  rows: { title: string; href: string }[];
  image: ImageKey;
  cta: { label: string; href: string };
};

/** "No guesswork. Just growth." style split: text + tick chips + link rows on the left, tall photo on the right. */
export function SplitFeature({ label, title, lead, checks, rows, image, cta }: Props) {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container className="grid items-stretch gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="flex flex-col justify-center" data-stagger>
          <p className="border-b border-line pb-4 text-sm font-bold text-ink">{label}</p>
          <h2 className="text-h2 border-b border-line py-7 font-extrabold text-ink">{title}</h2>
          <p className="pt-7 text-lead">{lead}</p>
          <ul className="grid gap-x-8 gap-y-3 py-7 sm:grid-cols-2">
            {checks.map((c) => (
              <li key={c} className="flex items-start gap-3 font-medium">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-tint text-brand"><Check aria-hidden className="size-4" strokeWidth={3} /></span>
                {c}
              </li>
            ))}
          </ul>
          <ul className="border-t border-line">
            {rows.map((r) => (
              <li key={r.href} className="border-b border-line">
                <Link href={r.href} className="group flex items-center justify-between py-5 text-xl font-bold text-ink transition-colors hover:text-brand-ink">
                  {r.title}
                  <ArrowUpRight aria-hidden className="size-6 text-brand transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-8"><Button href={cta.href} variant="outline" magnetic>{cta.label}</Button></div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] lg:min-h-[640px]">
          <div className="absolute inset-[-8%]" data-parallax="0.06">
            <Photo name={image} sizes="(min-width:1024px) 640px, 100vw" className="size-full" />
          </div>
        </div>
      </Container>
    </section>
  );
}
