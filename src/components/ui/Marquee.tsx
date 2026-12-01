import { cn } from "@/lib/utils";

/** CSS-only infinite marquee (cheap on the main thread). Duplicated track hidden from assistive tech. */
export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const track = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((w) => (
        <li key={w} className="flex items-center gap-10 whitespace-nowrap text-2xl font-extrabold tracking-tight text-navy md:text-4xl">
          {w}
          <span aria-hidden className="size-2.5 rotate-45 bg-signal" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("overflow-hidden border-y border-line bg-white py-6 md:py-8", className)} role="region" aria-label="Our focus areas">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">{track(false)}{track(true)}</div>
    </div>
  );
}
