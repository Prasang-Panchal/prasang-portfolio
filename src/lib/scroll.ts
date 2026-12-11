import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function setLenisInstance(instance: Lenis | undefined) {
  if (typeof window !== "undefined") {
    window.__lenis = instance;
  }
}

export function scrollToElement(id: string, offset = -88) {
  const el = document.getElementById(id);
  if (!el) return;

  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset, duration: 1.1 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToTop() {
  if (window.__lenis) {
    window.__lenis.scrollTo(0, { duration: 1.15 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
