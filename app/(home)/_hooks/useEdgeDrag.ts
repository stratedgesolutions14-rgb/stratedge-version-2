import { useCallback, useEffect, useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

// edge-hero.css places the frames inside these stops: change both together.
const MIN = 0.07;
const MAX = 0.93;
const CENTER = 0.5;
const KEY_STEP = 0.05;

const clamp = (value: number) => Math.min(MAX, Math.max(MIN, value));

/**
 * The draggable edge between the software and marketing halves of the hero.
 *
 * The position lives in a CSS variable (`--edge`, 0–1) on the root element;
 * CSS turns it into transforms, so moving the edge never touches layout.
 * Writes are batched to one per animation frame, and the root's size is read
 * only when a drag starts, never while it moves.
 */
export function useEdgeDrag(prefersReducedMotion: boolean) {
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const position = useRef(CENTER);
  const frame = useRef(0);
  const dragBox = useRef<{ left: number; width: number } | null>(null);
  const introFrame = useRef(0);

  const write = useCallback(() => {
    frame.current = 0;
    const value = position.current;
    rootRef.current?.style.setProperty("--edge", value.toFixed(4));
    const percent = Math.round(value * 100);
    handleRef.current?.setAttribute("aria-valuenow", String(percent));
    handleRef.current?.setAttribute(
      "aria-valuetext",
      `Software ${percent}%, marketing ${100 - percent}%`,
    );
  }, []);

  const moveTo = useCallback(
    (value: number) => {
      position.current = clamp(value);
      if (!frame.current) frame.current = requestAnimationFrame(write);
    },
    [write],
  );

  const stopIntro = useCallback(() => {
    cancelAnimationFrame(introFrame.current);
    introFrame.current = 0;
    rootRef.current?.setAttribute("data-touched", "true");
  }, []);

  // One sweep on load shows that the edge moves and what hides under each side.
  useEffect(() => {
    if (prefersReducedMotion) return;
    // Repeated stops are short pauses, so each hidden picture is seen for a moment.
    const stops = [CENTER, 0.8, 0.8, 0.2, 0.2, CENTER];
    const duration = 4600;
    const startDelay = 900;
    let start = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start - startDelay;
      if (elapsed >= 0) {
        const t = Math.min(1, elapsed / duration);
        const segment = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
        const local = t * (stops.length - 1) - segment;
        const eased = local < 0.5 ? 2 * local * local : 1 - (-2 * local + 2) ** 2 / 2;
        moveTo(stops[segment] + (stops[segment + 1] - stops[segment]) * eased);
        if (t === 1) return;
      }
      introFrame.current = requestAnimationFrame(tick);
    };

    introFrame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(introFrame.current);
  }, [moveTo, prefersReducedMotion]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const handleProps = {
    ref: handleRef,
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      const root = rootRef.current;
      if (!root) return;
      stopIntro();
      const box = root.getBoundingClientRect();
      dragBox.current = { left: box.left, width: box.width };
      event.currentTarget.setPointerCapture(event.pointerId);
      moveTo((event.clientX - box.left) / box.width);
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      const box = dragBox.current;
      if (box) moveTo((event.clientX - box.left) / box.width);
    },
    onPointerUp: () => {
      dragBox.current = null;
    },
    onPointerCancel: () => {
      dragBox.current = null;
    },
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
      const moves: Record<string, number> = {
        ArrowLeft: position.current - KEY_STEP,
        ArrowDown: position.current - KEY_STEP,
        ArrowRight: position.current + KEY_STEP,
        ArrowUp: position.current + KEY_STEP,
        Home: MIN,
        End: MAX,
      };
      if (!(event.key in moves)) return;
      event.preventDefault();
      stopIntro();
      moveTo(moves[event.key]);
    },
  };

  /** Bring the edge back to the middle, e.g. when focus lands on a half's links. */
  const center = useCallback(() => {
    if (Math.abs(position.current - CENTER) < 0.01) return;
    stopIntro();
    moveTo(CENTER);
  }, [moveTo, stopIntro]);

  return { rootRef, handleProps, center, min: MIN, max: MAX };
}
