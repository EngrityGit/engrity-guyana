export function Stat({ value, suffix = "", prefix = "", label, count = true }: { value: number | string; suffix?: string; prefix?: string; label: string; count?: boolean }) {
  return (
    <div className="rounded-card bg-surface p-7 md:p-8">
      <p className="text-5xl font-extrabold tracking-tight text-brand md:text-6xl">
        {prefix}
        <span data-count={count && typeof value === "number" ? value : undefined}>{value}</span>
        {suffix}
      </p>
      <p className="mt-2 font-medium text-ink">{label}</p>
    </div>
  );
}
