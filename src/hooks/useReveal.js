import { useEffect } from "react";

/**
 * Fades in elements marked with data-reveal once, as they enter the viewport.
 * Content stays visible when motion is reduced or IntersectionObserver is missing.
 */
export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    for (const item of items) {
      // Skip anything already on screen so the first view never flashes.
      if (item.getBoundingClientRect().top < window.innerHeight) continue;
      item.classList.add("will-reveal");
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, []);
}
