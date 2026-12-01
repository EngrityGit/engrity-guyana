import type { LucideIcon } from "lucide-react";

/** Honest empty state for listings with no entries. */
export function EmptyState({ icon: Icon, title, text, action }: { icon: LucideIcon; title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-card border-2 border-dashed border-brand/30 bg-white p-8 text-center md:p-12">
      <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-tint text-brand"><Icon aria-hidden className="size-7" /></span>
      <h3 className="text-h3 mt-5 font-extrabold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
