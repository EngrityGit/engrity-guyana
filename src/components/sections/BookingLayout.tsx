import type { LucideIcon } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { CheckList } from "@/components/ui/CheckList";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import type { FormKind } from "@/lib/forms";
import type { ImageKey } from "@/data/images";

type Props = {
  kind: FormKind;
  eyebrow: string;
  title: string;
  lead: string;
  icon: LucideIcon;
  crumbs: { name: string; path: string }[];
  steps: { t: string; d: string }[];
  includeTitle: string;
  include: string[];
  chips?: string[];
  image?: ImageKey;
};

/** Shared layout for the two booking pages: hero, form (left), guidance sidebar (right). */
export function BookingLayout({ kind, eyebrow, title, lead, icon, crumbs, steps, includeTitle, include, chips, image }: Props) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} crumbs={crumbs} icon={icon} chips={chips} image={image} />
      <Section className="pt-4 md:pt-8">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <EnquiryForm kind={kind} id="booking-form" />
          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="rounded-card bg-tint p-8">
              <h2 className="text-h3 font-extrabold text-brand">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-strong font-extrabold text-white">{i + 1}</span>
                    <div><p className="font-bold text-ink">{s.t}</p><p className="text-[0.97rem]">{s.d}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-card bg-surface p-8">
              <h2 className="text-h3 font-extrabold text-brand">{includeTitle}</h2>
              <div className="mt-5"><CheckList items={include} /></div>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
