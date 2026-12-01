import type Lenis from "lenis";

/** Shared handle so modals / menus can pause smooth scrolling while open. */
export const lenisRef: { current: Lenis | null } = { current: null };

export function lockScroll(lock: boolean) {
  const root = document.documentElement;
  if (lock) {
    lenisRef.current?.stop();
    root.style.overflow = "hidden";
  } else {
    lenisRef.current?.start();
    root.style.overflow = "";
  }
}
