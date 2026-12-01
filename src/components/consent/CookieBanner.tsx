"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { lockScroll } from "@/lib/lenis";
import { cn } from "@/lib/utils";
import { useConsent } from "./ConsentProvider";

const categories = [
  { key: "necessary", title: "Strictly necessary", locked: true, text: "Required for the site to work: remembering your cookie choice and securing forms. These cannot be switched off." },
  { key: "preferences", title: "Preferences", text: "Remember optional settings such as embedded-video preferences so you do not have to repeat them." },
  { key: "analytics", title: "Analytics", text: "Anonymous statistics (Google Analytics, only if enabled by the site owner) that show which pages are useful so we can improve the site." },
  { key: "marketing", title: "Marketing", text: "Currently not used. If advertising or remarketing tools are ever added they will stay off until you opt in." },
] as const;

function Toggle({ checked, onChange, disabled, label }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean; label: string }) {
  return (
    <button
      type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors", checked ? "bg-brand-strong" : "bg-ink/25", disabled && "opacity-60")}
    >
      <span className={cn("absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow transition-transform", checked && "translate-x-5")} />
    </button>
  );
}

export function CookieBanner() {
  const { ready, decided, choices, settingsOpen, openSettings, closeSettings, acceptAll, rejectAll, save } = useConsent();
  const [draft, setDraft] = useState({ preferences: false, analytics: false, marketing: false });
  const dialogRef = useRef<HTMLDivElement>(null);
  const [late, setLate] = useState(false);
  // Show the banner a moment after load so it never becomes the Largest Contentful Paint element
  useEffect(() => { const t = setTimeout(() => setLate(true), 3500); return () => clearTimeout(t); }, []);

  useEffect(() => {
    if (settingsOpen) setDraft({ preferences: choices.preferences, analytics: choices.analytics, marketing: choices.marketing });
  }, [settingsOpen, choices]);

  // Modal behaviour: scroll lock, Esc to close, focus trap
  useEffect(() => {
    if (!settingsOpen) return;
    lockScroll(true);
    const prev = document.activeElement as HTMLElement | null;
    const el = dialogRef.current;
    el?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSettings();
      if (e.key === "Tab" && el) {
        const f = el.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      prev?.focus?.();
    };
  }, [settingsOpen, closeSettings]);

  if (!ready) return null;

  return (
    <>
      {!decided && !settingsOpen && late && (
        <div role="region" aria-label="Cookie consent" className="fixed inset-x-4 bottom-4 z-[70] rounded-3xl border border-line bg-white p-6 shadow-lift sm:right-auto sm:max-w-md">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-surface text-brand"><Cookie aria-hidden className="size-5" /></span>
            <div>
              <p className="font-bold text-ink">We value your privacy</p>
              <p className="mt-1 text-sm leading-relaxed text-ink">
                We use essential cookies to run this site and, with your permission, analytics to improve it. Read our{" "}
                <Link href="/cookie-policy" className="font-semibold text-brand-ink underline underline-offset-2">Cookie Policy</Link>.
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button onClick={acceptAll} arrow={false}>Accept all</Button>
            <Button onClick={rejectAll} variant="secondary" arrow={false}>Reject non-essential</Button>
            <Button onClick={openSettings} variant="ghost" arrow={false}>Customise</Button>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/55 p-0 sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) closeSettings(); }}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="cookie-title" data-lenis-prevent className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-white p-6 shadow-lift sm:rounded-[2rem] sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="cookie-title" className="text-2xl font-extrabold text-brand">Cookie preferences</h2>
                <p className="mt-2 text-ink">Choose which cookies and similar technologies we may use. You can change your mind at any time from the footer.</p>
              </div>
              <button type="button" onClick={closeSettings} aria-label="Close cookie preferences" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-ink hover:bg-tint"><X aria-hidden className="size-5" /></button>
            </div>
            <ul className="mt-6 space-y-3">
              {categories.map((c) => {
                const locked = "locked" in c && c.locked;
                const checked = locked ? true : draft[c.key as keyof typeof draft];
                return (
                  <li key={c.key} className="flex items-start justify-between gap-5 rounded-2xl bg-surface p-5">
                    <div>
                      <p className="font-bold text-ink">{c.title}{locked && <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-brand-ink">Always on</span>}</p>
                      <p className="mt-1 text-sm text-ink">{c.text}</p>
                    </div>
                    <Toggle label={c.title} checked={checked} disabled={locked} onChange={(v) => setDraft((d) => ({ ...d, [c.key]: v }))} />
                  </li>
                );
              })}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={() => save(draft)} arrow={false}>Save preferences</Button>
              <Button onClick={acceptAll} variant="secondary" arrow={false}>Accept all</Button>
              <Button onClick={rejectAll} variant="ghost" arrow={false}>Reject non-essential</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  const { openSettings } = useConsent();
  return <button type="button" onClick={openSettings} className={className}>Cookie settings</button>;
}
