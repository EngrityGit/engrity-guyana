import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { inspectionHref, inspectionServices } from "@/content/inspectionServices";

export function InspectionShowcase({ title = "Specialist inspection services across Guyana", exclude }: { title?: string; exclude?: string }) {
  return (
    <Section id="inspection-services">
      <Container>
        <h2 className="text-h2 max-w-3xl font-extrabold text-brand">{title}</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {inspectionServices.filter((s) => s.slug !== exclude).map((s) => (
            <li key={s.slug}>
              <Link href={inspectionHref(s.slug)} className="group relative isolate flex h-80 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white">
                <Photo name={s.image} sizes="(min-width:1024px) 600px, 100vw" className="absolute inset-0 -z-20" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06122b] via-[#06122b]/55 to-transparent" />
                <h3 className="flex items-center justify-between gap-3 text-2xl font-extrabold text-white">{s.title}<ArrowUpRight aria-hidden className="size-6 shrink-0" /></h3>
                <p className="mt-2 text-white/85">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
