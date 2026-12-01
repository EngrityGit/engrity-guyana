import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-brand-ink", className)}>
      <span aria-hidden className="h-0.5 w-6 rounded bg-signal" />
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, description, align = "left", as: Tag = "h2", className, light }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <div data-reveal><Eyebrow className={cn(align === "center" && "justify-center", light && "text-white")}>{eyebrow}</Eyebrow></div>}
      <Tag data-reveal className={cn("mt-4 font-extrabold", Tag === "h1" ? "text-h1" : "text-h2", light ? "text-white" : "text-brand")}>{title}</Tag>
      {description && <p data-reveal className={cn("text-lead mt-5", light ? "text-white/90" : "text-ink")}>{description}</p>}
    </div>
  );
}
