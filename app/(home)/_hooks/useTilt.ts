import { useCallback, useRef } from "react";
import type { PointerEvent } from "react";

/**
 * Tilts an element towards the mouse pointer.
 *
 * Writes `--tilt-x` and `--tilt-y` (each -1 to 1) on the element once per
 * animation frame; CSS turns them into a 3D rotation. The element's box is
 * read when the pointer enters, never while it moves. Touch and pen input,
 * and visitors who prefer reduced motion, get no tilt.
 */
export function useTilt<T extends HTMLElement>(prefersReducedMotion: boolean) {
  const ref = useRef<T>(null);
  const box = useRef<DOMRect | null>(null);
  const frame = useRef(0);
  const target = useRef({ x: 0, y: 0 });

  const write = useCallback(() => {
    frame.current = 0;
    ref.current?.style.setProperty("--tilt-x", target.current.x.toFixed(3));
    ref.current?.style.setProperty("--tilt-y", target.current.y.toFixed(3));
  }, []);

  const set = useCallback(
    (x: number, y: number) => {
      target.current = { x, y };
      if (!frame.current) frame.current = requestAnimationFrame(write);
    },
    [write],
  );

  const tiltProps = {
    ref,
    onPointerEnter: (event: PointerEvent<T>) => {
      if (event.pointerType !== "mouse" || prefersReducedMotion) return;
      box.current = event.currentTarget.getBoundingClientRect();
    },
    onPointerMove: (event: PointerEvent<T>) => {
      const rect = box.current;
      if (!rect) return;
      set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
      );
    },
    onPointerLeave: () => {
      box.current = null;
      set(0, 0);
    },
  };

  return tiltProps;
}
