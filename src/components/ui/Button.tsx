import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Button system (matches the engrity.com hero button):
 *  primary  — solid brand blue, 12px radius, uppercase, lifts on hover with a blue glow
 *  outline  — transparent with blue border; blue fill sweeps up from the bottom on hover
 *  glass    — transparent with white border for dark/photo backgrounds; fills white on hover
 *  white / secondary / ghost — supporting styles
 */
type Variant = "primary" | "outline" | "glass" | "secondary" | "white" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[12px] font-bold uppercase tracking-[0.04em] whitespace-nowrap select-none " +
  "transition-[color,background-color,border-color,box-shadow,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

// Fill-sweep layer used by outline / glass
const sweep =
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-[inherit] before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-y-100";

const variants: Record<Variant, string> = {
  primary: "bg-brand-strong text-white hover:bg-brand hover:shadow-[0_15px_35px_rgb(0_113_254/0.4)]",
  outline: cn("border-2 border-brand-strong bg-transparent text-brand-ink before:bg-brand-strong hover:text-white hover:shadow-[0_15px_35px_rgb(0_113_254/0.3)]", sweep),
  glass: cn("border-2 border-white/70 bg-white/5 text-white backdrop-blur-sm before:bg-white hover:border-white hover:text-brand-ink", sweep),
  secondary: "bg-surface text-ink hover:bg-tint hover:shadow-[0_15px_35px_rgb(0_113_254/0.18)]",
  white: "bg-white text-brand-ink hover:shadow-[0_15px_35px_rgb(0_113_254/0.25)]",
  ghost: "bg-transparent text-brand-ink hover:bg-surface",
};
const sizes: Record<Size, string> = {
  md: "h-12 px-7 text-[0.8rem]",
  lg: "h-14 px-9 text-[0.85rem] md:px-11",
};

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  arrow?: "right" | "up-right" | false;
  magnetic?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  external?: boolean;
};

export function Button({ children, href, variant = "primary", size = "md", arrow = "right", magnetic, className, type = "button", disabled, onClick, ariaLabel, external }: Props) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const Arrow = arrow === "up-right" ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      <span className="relative">{children}</span>
      {arrow && <Arrow aria-hidden className="relative size-[1.2em] transition-transform duration-300 group-hover/btn:translate-x-1" />}
    </>
  );
  if (href) {
    const isExternal = external ?? /^https?:/.test(href);
    return isExternal ? (
      <a href={href} className={cls} data-magnetic={magnetic ? "" : undefined} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>{inner}</a>
    ) : (
      <Link href={href} className={cls} data-magnetic={magnetic ? "" : undefined} aria-label={ariaLabel}>{inner}</Link>
    );
  }
  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick} aria-label={ariaLabel} data-magnetic={magnetic ? "" : undefined}>{inner}</button>
  );
}
