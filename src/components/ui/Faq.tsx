import { Plus } from "lucide-react";
import type { FAQ } from "@/content/services";
import { Container, Section } from "./Container";
import { SectionHeading } from "./Typography";

/** Native <details> = zero JS, accessible, crawlable. */
export function FaqSection({ faqs, title = "Frequently asked questions", eyebrow = "FAQ" }: { faqs: FAQ[]; title?: string; eyebrow?: string }) {
  return (
    <Section>
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="space-y-3" data-stagger>
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-surface p-1 open:bg-tint/60 transition-colors">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-brand transition-transform duration-300 group-open:rotate-45">
                  <Plus aria-hidden className="size-5" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-ink">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
