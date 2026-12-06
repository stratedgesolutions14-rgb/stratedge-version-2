import { useRef } from "react";
import type { PointerEvent } from "react";

/** Furthest the dial leans towards the pointer, in degrees. */
const MAX_SWAY = 3;

/**
 * Leans a hanging element towards the mouse, like it is being nudged.
 * Writes `--sway` on the element (read by CSS, which eases it), once per frame.
 * Spread `swayProps` on the area that should react; pass the hanging element to `ref`.
 */
export function useSway<T extends HTMLElement>(prefersReducedMotion: boolean) {
  const ref = useRef<T>(null);
  const frame = useRef(0);

  const setSway = (degrees: number) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty("--sway", `${degrees.toFixed(2)}deg`);
    });
  };

  const swayProps = {
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const element = ref.current;
      if (prefersReducedMotion || event.pointerType !== "mouse" || !element) return;
      const box = element.getBoundingClientRect();
      const offset = (event.clientX - (box.left + box.width / 2)) / box.width;
      // Pushed away from the pointer, as if brushed past.
      setSway(Math.max(-MAX_SWAY, Math.min(MAX_SWAY, -offset * MAX_SWAY)));
    },
    onPointerLeave: () => setSway(0),
  };

  return { ref, swayProps };
}
