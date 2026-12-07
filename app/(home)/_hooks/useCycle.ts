import { useEffect, useState, type RefObject } from "react";

/**
 * Steps an index through `count` items every `ms`, while `ref` is on screen.
 * Returns the index, a setter for picking one directly (which restarts the
 * timer), and how many changes there have been (for spin animations).
 * Never advances on its own with reduced motion.
 */
export function useCycle(ref: RefObject<HTMLElement | null>, count: number, ms: number) {
  const [state, setState] = useState({ index: 0, changes: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        setState((s) => ({ index: (s.index + 1) % count, changes: s.changes + 1 }));
      }, ms);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else window.clearInterval(timer);
    });
    observer.observe(el);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [ref, count, ms, state.index]);

  const select = (index: number) =>
    setState((s) => (s.index === index ? s : { index, changes: s.changes + 1 }));

  return { index: state.index, changes: state.changes, select };
}
