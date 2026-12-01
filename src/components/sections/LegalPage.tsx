import { Container, Section } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

export const LEGAL_UPDATED = "30 November 2026";

export function LegalPage({ title, path, description, children }: { title: string; path: string; description: string; children: React.ReactNode }) {
  const crumbs = [{ name: title, path }];
  return (
    <>
      <JsonLd data={graph(webPageSchema({ name: title, description, path }), breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]))} />
      <section className="pt-8 pb-8 md:pt-12">
        <Container>
          <Breadcrumbs items={crumbs} />
          <h1 className="text-h1 hero-in mt-8">{title}</h1>
          <p className="hero-in mt-4 text-ink" style={{ "--d": 100 } as React.CSSProperties}>Last updated: {LEGAL_UPDATED}</p>
        </Container>
      </section>
      <Section className="pt-6">
        <Container><div className="prose-engrity mx-auto max-w-3xl">{children}</div></Container>
      </Section>
    </>
  );
}
