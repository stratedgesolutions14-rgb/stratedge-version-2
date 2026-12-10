import { useEffect, type RefObject } from "react";

const START_MS = 350;
/**
 * Line two drops in by itself (CSS, see hero.css) from 650ms after page
 * start. If the script is not ready a little before that, the first flight is
 * skipped rather than snatching back letters that are already showing.
 */
const LATEST_FIRST_RUN_MS = 550;
const STAGGER_MS = 25;
const FLIGHT_MS = 750;
const DROP_MS = 550;

/** An element's layout position inside `root`, ignoring any transforms. */
function layoutPosition(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/**
 * Turns line one of the headline into line two. Each letter of line two with
 * `data-from="<k>"` starts on top of the letter of line one with `data-k="<k>"`
 * and arcs down into place; the rest drop in after them. Plays once the fonts
 * are ready (only if that is early, see LATEST_FIRST_RUN_MS), and again
 * whenever the pointer comes onto the headline.
 * Never with reduced motion.
 */
export function useLetterFlight(titleRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animations: Animation[] = [];
    let cancelled = false;

    const play = (firstRun: boolean) => {
      if (firstRun && performance.now() > LATEST_FIRST_RUN_MS) return;
      if (animations.some((a) => a.playState === "running")) return;
      animations.forEach((a) => a.cancel());
      animations = [];

      // The first run is timed from page start, so a slow load does not add a further wait.
      const start = firstRun ? Math.max(0, START_MS - performance.now()) : 0;
      const letters = Array.from(title.querySelectorAll<HTMLElement>(".hero__line--2 .hero__char"));
      let flown = 0;
      let dropped = 0;

      letters.forEach((letter) => {
        const from = letter.dataset.from;
        const source = from ? title.querySelector<HTMLElement>(`[data-k="${from}"]`) : null;

        if (source) {
          const a = layoutPosition(source, title);
          const b = layoutPosition(letter, title);
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          animations.push(
            letter.animate(
              [
                { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 },
                { transform: `translate(${dx}px, ${dy}px)`, opacity: 1, offset: 0.12 },
                {
                  transform: `translate(${dx * 0.45}px, ${dy * 0.55}px) rotate(${dx > 0 ? -8 : 8}deg) scale(1.12)`,
                  offset: 0.55,
                },
                { transform: "none", opacity: 1 },
              ],
              {
                duration: FLIGHT_MS,
                delay: start + flown * STAGGER_MS,
                easing: "cubic-bezier(0.65, 0, 0.3, 1)",
                fill: "both",
              },
            ),
          );
          flown += 1;
        } else {
          animations.push(
            letter.animate(
              [
                { transform: "translateY(-0.9em) scale(0.3) rotate(-25deg)", opacity: 0 },
                { opacity: 1, offset: 0.4 },
                { transform: "none", opacity: 1 },
              ],
              {
                duration: DROP_MS,
                delay: start + FLIGHT_MS * 0.6 + dropped * STAGGER_MS * 2,
                easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                fill: "both",
              },
            ),
          );
          dropped += 1;
        }
      });
    };

    const onEnter = () => play(false);

    document.fonts.ready.then(() => {
      if (cancelled) return;
      play(true);
      title.addEventListener("pointerenter", onEnter);
    });

    return () => {
      cancelled = true;
      title.removeEventListener("pointerenter", onEnter);
      animations.forEach((a) => a.cancel());
    };
  }, [titleRef]);
}
