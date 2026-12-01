"use client";

import { useEffect, useState, type ComponentType } from "react";

/** Loads GSAP + Lenis after first paint/idle so they never compete with LCP or add to Total Blocking Time. */
export function MotionLoader() {
  const [C, setC] = useState<ComponentType | null>(null);
  useEffect(() => {
    let cancelled = false;
    const start = () => import("./Motion").then((m) => { if (!cancelled) setC(() => m.Motion); });
    const run = () => ("requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 600));
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
    return () => { cancelled = true; };
  }, []);
  return C ? <C /> : null;
}
