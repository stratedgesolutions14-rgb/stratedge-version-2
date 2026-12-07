import { useEffect, type RefObject } from "react";

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/**
 * Scroll timing for a section that unfolds as it comes into view. Sets two
 * variables on `ref`, each running from 0 to 1:
 * - `--open` while the section's top rises from 95% to 35% of the window;
 * - `--read` while it rises from 70% to 5%.
 * Both stay at their CSS default (1, fully open) with reduced motion.
 */
export function useUnfold(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      el.style.setProperty("--open", clamp01((vh * 0.95 - top) / (vh * 0.6)).toFixed(4));
      el.style.setProperty("--read", clamp01((vh * 0.7 - top) / (vh * 0.65)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
}
