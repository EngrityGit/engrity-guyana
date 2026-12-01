import { cn } from "@/lib/utils";

/** Uniform page shell: same max-width and side padding on every page. */
export function Container({ className, children, as: Tag = "div" }: { className?: string; children: React.ReactNode; as?: React.ElementType }) {
  return <Tag className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12", className)}>{children}</Tag>;
}

/** Uniform vertical rhythm for every section. */
export function Section({ className, children, id, tone = "white", ariaLabel }: {
  className?: string; children: React.ReactNode; id?: string; tone?: "white" | "surface"; ariaLabel?: string;
}) {
  return (
    <section id={id} aria-label={ariaLabel} className={cn("relative py-16 md:py-24", tone === "surface" && "bg-surface/60", className)}>
      {children}
    </section>
  );
}
