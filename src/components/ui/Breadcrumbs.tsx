import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-ink/80">
        <li><Link href="/" className="font-medium hover:text-brand-ink">Home</Link></li>
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1.5">
            <ChevronRight aria-hidden className="size-4 text-ink/50" />
            {i === items.length - 1 ? <span aria-current="page" className="font-semibold text-ink">{it.name}</span> : <Link href={it.path} className="font-medium hover:text-brand-ink">{it.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
