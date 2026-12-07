import { useEffect, useState, type RefObject } from "react";

/**
 * The index of the item in `listRef` (its direct children) nearest the middle
 * of the window, updated as the page scrolls. Hover or focus on an item
 * (`select`) picks it directly, until the next scroll.
 */
export function useActiveItem(listRef: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];

    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.5;
      let best = 0;
      let bestDistance = Infinity;
      items.forEach((item, i) => {
        const r = item.getBoundingClientRect();
        const distance = Math.abs(r.top + r.height / 2 - middle);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setActive(best);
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
  }, [listRef]);

  return [active, setActive] as const;
}
