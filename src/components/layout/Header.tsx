"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { inspectionHref, inspectionServices } from "@/content/inspectionServices";
import { services } from "@/content/services";
import { mainNav } from "@/lib/site";
import { lockScroll } from "@/lib/lenis";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Lock scroll when open
  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const serviceActive = services.some((s) => pathname.startsWith(s.href));
  const activeServices = services.filter((s) => s.slug !== "careers");

  return (
    <header
      id="site-header"
      data-scrolled="false"
      data-hidden="false"
      className="sticky top-0 z-50 border-b border-transparent bg-white/90 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-500 data-[hidden=true]:-translate-y-full data-[scrolled=true]:border-line data-[scrolled=true]:shadow-[0_8px_30px_-20px_rgb(0_113_254/0.4)]"
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
        {/* Brand Logo */}
        <Link href="/" className="flex shrink-0 flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/brand/engrity-logo.svg" 
            alt="Engrity Guyana" 
            width={44} 
            height={40} 
            className="h-12 w-auto" 
          />
          <span className="mt-1 font-serif text-[12px] font-bold tracking-wide text-navy leading-none">
            Guyana
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              "children" in item ? (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    aria-haspopup="true"
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 font-semibold text-ink transition-colors hover:bg-surface",
                      serviceActive && "text-brand-ink"
                    )}
                  >
                    {item.label}
                    <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                  </Link>
                  <div className="invisible absolute top-full left-1/2 w-[760px] max-w-[94vw] -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility,translate] duration-300 [translate:-50%_8px] group-focus-within:visible group-focus-within:opacity-100 group-focus-within:[translate:-50%_0] group-hover:visible group-hover:opacity-100 group-hover:[translate:-50%_0]">
                    <div className="grid grid-cols-[1.25fr_1fr] gap-3 rounded-3xl border border-line bg-white p-3 shadow-lift">
                    <ul className="grid content-start gap-1">
                      {activeServices.map((s) => (
                        <li key={s.slug}>
                          <Link href={s.href} className="flex gap-3 rounded-2xl p-3.5 transition-colors hover:bg-surface">
                            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand">
                              <s.icon aria-hidden className="size-5" />
                            </span>
                            <span>
                              <span className="block font-bold text-ink">{s.title}</span>
                              <span className="mt-0.5 block text-sm leading-snug text-ink/80">{s.short}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="rounded-2xl bg-surface p-3">
                      <p className="px-3 py-2 font-bold text-brand-ink">Inspection services</p>
                      <ul>
                        {inspectionServices.map((s) => (
                          <li key={s.slug}>
                            <Link href={inspectionHref(s.slug)} aria-current={pathname === inspectionHref(s.slug) ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-3 py-2 font-semibold text-ink hover:bg-white aria-[current=page]:bg-white">
                              <s.icon aria-hidden className="size-4 text-brand" />{s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 font-semibold text-ink transition-colors hover:bg-surface",
                      isActive(item.href) && "text-brand-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button href="/book-consultation" variant="ghost" arrow={false}>Book Consultation</Button>
          <Button href="/book-inspection" magnetic>Book Inspection</Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-11 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-surface/80 active:scale-95 lg:hidden"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className={cn(
          "fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto bg-white/98 backdrop-blur-2xl transition-all duration-300 ease-in-out lg:hidden",
          open
            ? "pointer-events-auto visible opacity-100 translate-y-0"
            : "pointer-events-none invisible opacity-0 -translate-y-2"
        )}
      >
        <div className="flex min-h-full flex-col justify-between px-5 pt-3 pb-8 sm:px-8">
          <nav aria-label="Mobile Navigation">
            <ul className="flex flex-col divide-y divide-line/60">
              {mainNav.map((item) =>
                "children" in item ? (
                  <li key={item.label} className="py-2">
                    {/* Services Accordion Header */}
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      className={cn(
                        "flex w-full items-center justify-between py-3 text-lg font-bold transition-colors",
                        serviceActive ? "text-brand-ink" : "text-ink"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="flex size-8 items-center justify-center rounded-full bg-surface transition-transform duration-200">
                        <ChevronDown
                          aria-hidden
                          className={cn("size-4 transition-transform duration-300", servicesOpen && "rotate-180")}
                        />
                      </span>
                    </button>

                    {/* Collapsible Services Grid */}
                    <div
                      className={cn(
                        "grid transition-all duration-300 ease-in-out",
                        servicesOpen ? "grid-rows-[1fr] opacity-100 pt-1 pb-2" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <ul className="overflow-hidden space-y-1.5">
                        {activeServices.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={s.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "flex items-start gap-3.5 rounded-2xl p-3 transition-colors active:bg-surface/70 hover:bg-surface",
                                pathname.startsWith(s.href) && "bg-tint/40 text-brand-ink"
                              )}
                            >
                              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-tint text-brand">
                                <s.icon aria-hidden className="size-4" />
                              </span>
                              <div className="flex-1">
                                <span className="block text-sm font-semibold text-ink">{s.title}</span>
                                <span className="block text-xs leading-relaxed text-ink/70 line-clamp-1">{s.short}</span>
                              </div>
                            </Link>
                            {s.slug === "inspection" && (
                              <ul className="my-1 ml-7 border-l border-line pl-3">
                                {inspectionServices.map((x) => (
                                  <li key={x.slug}>
                                    <Link href={inspectionHref(x.slug)} onClick={() => setOpen(false)} tabIndex={servicesOpen ? 0 : -1} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-surface">{x.title}</Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 text-lg font-bold transition-colors",
                        isActive(item.href) ? "text-brand-ink" : "text-ink hover:text-brand-ink"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="size-4 opacity-40" />
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Bottom Action Buttons */}
          <div className="mt-8 space-y-3 pt-4 border-t border-line/60">
            <Button href="/book-inspection" size="lg" className="w-full justify-center">
              Book an Inspection
            </Button>
            <Button href="/book-consultation" size="lg" variant="secondary" className="w-full justify-center">
              Book a Consultation
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}