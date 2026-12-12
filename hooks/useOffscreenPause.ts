import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** The page parts watched: every section and the footer. */
const WATCHED = "main section, .site-footer";

/**
 * Marks each section (and the footer) with `data-offscreen` while it is out of
 * view, so the CSS rule in globals.css pauses its animations. Endless
 * decorative loops nobody can see then cost nothing, which keeps the main
 * thread free (Total Blocking Time). They resume just before the part scrolls
 * back in. Re-runs on every page change.
 */
export function useOffscreenPause() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) delete el.dataset.offscreen;
          else el.dataset.offscreen = "";
        }
      },
      { rootMargin: "200px 0px" },
    );
    const parts = document.querySelectorAll<HTMLElement>(WATCHED);
    parts.forEach((part) => observer.observe(part));
    return () => {
      observer.disconnect();
      parts.forEach((part) => delete part.dataset.offscreen);
    };
  }, [pathname]);
}
