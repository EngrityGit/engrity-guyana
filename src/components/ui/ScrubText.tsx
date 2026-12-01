import { cn } from "@/lib/utils";

/** Words light up as you scroll (GSAP scrub). Text stays in the DOM as one paragraph for SEO/screen readers. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  return (
    <p data-scrub className={cn("text-h3 font-bold leading-snug text-ink md:text-[2.5rem] md:leading-[1.25]", className)}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="word inline-block pr-[0.28em]">{w}</span>
      ))}
    </p>
  );
}
