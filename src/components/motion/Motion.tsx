"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { lenisRef } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global motion layer: Lenis smooth scroll + GSAP/ScrollTrigger.
 * Everything is driven by data-attributes so server components stay zero-JS:
 *   data-reveal="up|left|right|scale|fade"  data-delay="0.2"   -> viewport reveal
 *   data-stagger                             -> children reveal one after another
 *   data-scrub                               -> words light up with scroll
 *   data-count="15"                          -> number counts up
 *   data-parallax="0.15"                     -> vertical parallax
 *   data-magnetic                            -> element follows the cursor slightly (hover devices)
 *   data-tilt                                -> 3D tilt + spotlight (hover devices)
 */
export function Motion() {
  const pathname = usePathname();

  // ---- Lenis (once) ----
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("reduce-motion")) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.getAttribute("href") === "#") return;
      const target = document.querySelector(a.getAttribute("href")!);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -88 });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // ---- Page animations (re-run on every route change) ----
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __mr?: boolean }).__mr = true;
    if (root.classList.contains("reduce-motion")) return;

    lenisRef.current?.scrollTo(0, { immediate: true });
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Reveal on enter
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1, x: 0, y: 0, scale: 1,
          duration: 1, ease: "power3.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Staggered children
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((parent) => {
        gsap.to(parent.children, {
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09,
          scrollTrigger: { trigger: parent, start: "top 88%", once: true },
        });
      });

      // Scroll-scrubbed words
      gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((p) => {
        gsap.to(p.querySelectorAll(".word"), {
          opacity: 1, ease: "none", stagger: 0.12,
          scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 50%", scrub: true },
        });
      });

      // Counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, {
          v: end, duration: 1.8, ease: "power2.out",
          onUpdate: () => { el.textContent = String(Math.round(o.v)); },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      // Parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.15);
        gsap.fromTo(el, { yPercent: speed * 100 }, {
          yPercent: -speed * 100, ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Scroll progress bar
      const bar = document.getElementById("scroll-progress");
      if (bar) {
        gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "max", scrub: 0.2 } });
      }

      // Header: hide on scroll down, show on scroll up
      const header = document.getElementById("site-header");
      if (header) {
        ScrollTrigger.create({
          start: 0, end: "max",
          onUpdate: (self) => {
            const y = self.scroll();
            header.dataset.scrolled = y > 12 ? "true" : "false";
            header.dataset.hidden = self.direction === 1 && y > 480 ? "true" : "false";
          },
        });
      }

      // Hover-only effects
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const cleanups: Array<() => void> = [];

        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const leave = () => { xTo(0); yTo(0); };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
        });

        gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
          gsap.set(el, { transformPerspective: 1000 });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            ry((px - 0.5) * 6);
            rx(-(py - 0.5) * 6);
            el.style.setProperty("--mx", `${px * 100}%`);
            el.style.setProperty("--my", `${py * 100}%`);
          };
          const leave = () => { rx(0); ry(0); };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
        });

        return () => cleanups.forEach((fn) => fn());
      });
    });

    // Re-measure once fonts/images have settled
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [pathname]);

  return <div id="scroll-progress" aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-brand" />;
}
