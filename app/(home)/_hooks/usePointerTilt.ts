import { useEffect, type RefObject } from "react";

/**
 * Tilts elements toward the pointer in 3D. Inside `containerRef`, the element
 * under the pointer that matches `selector` gets `--rx` / `--ry` (degrees) and
 * `--mx` / `--my` (pointer position, 0–100%); CSS does the rest. Only for
 * fine pointers, and never with reduced motion.
 */
export function usePointerTilt(containerRef: RefObject<HTMLElement | null>, selector: string, maxDeg = 8) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;

    let active: HTMLElement | null = null;
    let frame = 0;

    const reset = (el: HTMLElement) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(selector);
      if (active && active !== el) reset(active);
      active = el && container.contains(el) ? el : null;
      if (!active) return;
      const target = active;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        target.style.setProperty("--ry", `${((x - 0.5) * 2 * maxDeg).toFixed(2)}deg`);
        target.style.setProperty("--rx", `${((0.5 - y) * 2 * maxDeg).toFixed(2)}deg`);
        target.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        target.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      if (active) reset(active);
      active = null;
    };

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [containerRef, selector, maxDeg]);
}
