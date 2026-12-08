import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks page scroll for the site header.
 * - Returns true once the page has scrolled past `threshold` pixels. It starts
 *   true, so a page reloaded part way down never shows the see-through
 *   header over its content before the script runs; at the top it turns
 *   false as soon as it is checked.
 * - Scales `barRef` horizontally from 0 to 1 as the page scrolls from top to
 *   bottom (written straight to its style, so it never re-renders the header).
 */
export function useScrollProgress(barRef: RefObject<HTMLElement | null>, threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(true);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      setScrolled(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [barRef, threshold]);

  return scrolled;
}
