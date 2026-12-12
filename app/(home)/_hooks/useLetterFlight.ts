import { useEffect, type RefObject } from "react";

/**
 * The headline first appears through CSS alone (hero.css), which the browser
 * runs off the main thread, so line two shows within about a second on any
 * device. This hook only replays the flight later, when a mouse comes onto
 * the headline, and never before the page has settled.
 */
const REPLAY_AFTER_MS = 2500;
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
 * Replays line one turning into line two. Each letter of line two with
 * `data-from="<k>"` starts on top of the letter of line one with `data-k="<k>"`
 * and arcs down into place; the rest drop in after them. Plays when a mouse
 * comes onto the headline (not on touch, not in the first seconds).
 * Never with reduced motion.
 */
export function useLetterFlight(titleRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animations: Animation[] = [];
    const shownAt = performance.now();

    const play = () => {
      if (animations.some((a) => a.playState === "running")) return;
      animations.forEach((a) => a.cancel());
      animations = [];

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
                delay: flown * STAGGER_MS,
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
                delay: FLIGHT_MS * 0.6 + dropped * STAGGER_MS * 2,
                easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                fill: "both",
              },
            ),
          );
          dropped += 1;
        }
      });
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || performance.now() - shownAt < REPLAY_AFTER_MS) return;
      play();
    };
    title.addEventListener("pointerenter", onEnter);

    return () => {
      title.removeEventListener("pointerenter", onEnter);
      animations.forEach((a) => a.cancel());
    };
  }, [titleRef]);
}
