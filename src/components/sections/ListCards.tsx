import type { LucideIcon } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { Card, IconBadge } from "@/components/ui/Card";
import { CheckList } from "@/components/ui/CheckList";

export type ListGroup = { title: string; icon: LucideIcon; items: readonly string[]; tone?: "surface" | "tint" };

/** A heading + 1–3 cards each holding a check-list. Used on every service page. */
export function ListCards({ eyebrow, title, description, groups, tone = "white", columns }: {
  eyebrow?: string; title: string; description?: string; groups: ListGroup[]; tone?: "white" | "surface"; columns?: 1 | 2 | 3;
}) {
  const cols = columns ?? Math.min(groups.length, 3);
  return (
    <Section tone={tone}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div data-stagger className={`mt-12 grid gap-5 ${cols === 3 ? "lg:grid-cols-3" : cols === 2 ? "md:grid-cols-2" : ""}`}>
          {groups.map((g) => (
            <Card key={g.title} tone={g.tone ?? (tone === "surface" ? "white" : "surface")} tilt>
              <IconBadge icon={g.icon} tone={tone === "surface" ? "brand" : "white"} />
              <h3 className="text-h3 mt-5 mb-5 font-extrabold text-ink">{g.title}</h3>
              <CheckList items={g.items} />
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/** Icon + text tiles (no list), e.g. "Why choose Engrity", sectors. */
export function IconGrid({ eyebrow, title, description, items, tone = "white", cols = 3 }: {
  eyebrow?: string; title: string; description?: string; items: { icon: LucideIcon; title?: string; text: string }[]; tone?: "white" | "surface"; cols?: 2 | 3 | 4;
}) {
  const colCls = cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <Section tone={tone}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <ul data-stagger className={`mt-12 grid gap-5 ${colCls}`}>
          {items.map((it) => (
            <li key={it.title ?? it.text}>
              <Card tone={tone === "surface" ? "white" : "surface"} tilt className="h-full">
                <IconBadge icon={it.icon} tone={tone === "surface" ? "brand" : "white"} />
                {it.title && <h3 className="text-h3 mt-5 font-extrabold text-ink">{it.title}</h3>}
                <p className={it.title ? "mt-2.5" : "mt-5 font-semibold"}>{it.text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
