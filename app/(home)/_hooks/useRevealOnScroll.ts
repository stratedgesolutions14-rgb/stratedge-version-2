import { useEffect } from "react";

const READY_CLASS = "home-reveal-ready";

/**
 * Fades `[data-reveal]` elements in as they scroll into view.
 * Content stays visible without JavaScript: elements are only hidden once the
 * observer is running, and never when the visitor prefers reduced motion.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      // Start a little before the element reaches the viewport.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    targets.forEach((target) => observer.observe(target));
    root.classList.add(READY_CLASS);

    return () => {
      observer.disconnect();
      root.classList.remove(READY_CLASS);
    };
  }, []);
}
