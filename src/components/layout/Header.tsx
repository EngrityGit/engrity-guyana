"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";
import { mainNav } from "@/lib/site";
import { lockScroll } from "@/lib/lenis";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const serviceActive = services.some((s) => pathname.startsWith(s.href));

  return (
    <header
      id="site-header"
      data-scrolled="false"
      data-hidden="false"
      className="sticky top-0 z-50 border-b border-transparent bg-white/85 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-500 data-[hidden=true]:-translate-y-full data-[scrolled=true]:border-line data-[scrolled=true]:shadow-[0_8px_30px_-20px_rgb(0_113_254/0.4)]"
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/engrity-mark.svg" alt="" width={44} height={40} className="h-10 w-auto" />
          <span className="leading-none">
            <span className="block font-serif text-[1.65rem] font-bold tracking-tight text-navy">Engrity</span>
            <span className="mt-1 block text-[0.68rem] font-extrabold uppercase tracking-[0.28em] text-brand-ink">Guyana</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              "children" in item ? (
                <li key={item.label} className="group relative">
                  <Link href={item.href} aria-haspopup="true" className={cn("flex items-center gap-1 rounded-full px-4 py-2 font-semibold text-ink transition-colors hover:bg-surface", serviceActive && "text-brand-ink")}>
                    {item.label}
                    <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                  </Link>
                  <div className="invisible absolute top-full left-1/2 w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility,translate] duration-300 [translate:-50%_8px] group-focus-within:visible group-focus-within:opacity-100 group-focus-within:[translate:-50%_0] group-hover:visible group-hover:opacity-100 group-hover:[translate:-50%_0]">
                    <ul className="grid grid-cols-2 gap-1.5 rounded-3xl border border-line bg-white p-3 shadow-lift">
                      {services.filter((s) => s.slug !== "careers").map((s) => (
                        <li key={s.slug}>
                          <Link href={s.href} className="flex gap-3 rounded-2xl p-3.5 transition-colors hover:bg-surface">
                            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><s.icon aria-hidden className="size-5" /></span>
                            <span>
                              <span className="block font-bold text-ink">{s.title}</span>
                              <span className="mt-0.5 block text-sm leading-snug text-ink/80">{s.short}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={cn("block rounded-full px-4 py-2 font-semibold text-ink transition-colors hover:bg-surface", isActive(item.href) && "text-brand-ink")}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href="/book-consultation" variant="ghost" arrow={false}>Book Consultation</Button>
          <Button href="/book-inspection" magnetic>Book Inspection</Button>
        </div>

        <button
          type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-12 items-center justify-center rounded-full bg-surface text-ink lg:hidden"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" data-lenis-prevent className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white px-5 pt-4 pb-10 sm:px-8 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line">
              {[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, ...services.map((s) => ({ label: s.title, href: s.href })), { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={cn("flex items-center justify-between py-4 text-xl font-bold text-ink", isActive(l.href) && "text-brand-ink")}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <Button href="/book-inspection" size="lg">Book an Inspection</Button>
            <Button href="/book-consultation" size="lg" variant="secondary">Book a Consultation</Button>
          </div>
        </div>
      )}
    </header>
  );
}
