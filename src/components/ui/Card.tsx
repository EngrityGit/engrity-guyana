import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  tone?: "surface" | "tint" | "white";
  hover?: boolean;
  className?: string;
  as?: React.ElementType;
  tilt?: boolean;
};

/** Reusable card. surface = #ecf0f8 (default), tint = #cee7ff (use sparingly), white = outlined. */
export function Card({ children, tone = "surface", hover = true, className, as: Tag = "div", tilt }: Props) {
  return (
    <Tag
      data-tilt={tilt ? "" : undefined}
      className={cn(
        "rounded-card p-7 md:p-8",
        tone === "surface" && "bg-surface",
        tone === "tint" && "bg-tint",
        tone === "white" && "border border-line bg-white",
        hover && "transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function IconBadge({ icon: Icon, tone = "white", className }: { icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>; tone?: "white" | "brand"; className?: string }) {
  return (
    <span className={cn("inline-flex size-12 shrink-0 items-center justify-center rounded-2xl", tone === "white" ? "bg-white text-brand shadow-sm" : "bg-brand-strong text-white", className)}>
      <Icon aria-hidden className="size-6" />
    </span>
  );
}
