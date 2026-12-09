import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

/** Degrees the ring turns per pixel dragged. */
const DRAG_DEG_PER_PX = 0.22;
/** How long the ring rests on each panel before turning on by itself (ms). */
const AUTO_MS = 4200;

/**
 * Drives a ring of `count` panels. `step` counts panels turned (any integer,
 * so the ring always turns the short way and never jumps back round);
 * `active` is the panel facing front. The ring turns on by itself unless it
 * is paused (pointer or focus on it) or the visitor prefers reduced motion.
 * Dragging sideways spins it live; letting go snaps to the nearest panel,
 * thrown on a little by the speed of the drag. `wasDrag` tells a click that
 * ends a drag from a real click.
 */
export function useRing(count: number) {
  const [step, setStep] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const start = useRef<{ x: number; t: number; lastX: number; lastT: number } | null>(null);
  const moved = useRef(false);

  const per = 360 / count;
  const active = ((step % count) + count) % count;

  const go = useCallback((by: number) => setStep((s) => s + by), []);

  /** Turn the short way round to panel `i`. */
  const goTo = useCallback(
    (i: number) => {
      const d = ((((i - active) % count) + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
      setStep((s) => s + d);
    },
    [active, count],
  );

  useEffect(() => {
    if (paused || drag !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(1), AUTO_MS);
    return () => window.clearTimeout(id);
  }, [step, paused, drag, go]);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    start.current = { x: e.clientX, t: e.timeStamp, lastX: e.clientX, lastT: e.timeStamp };
    moved.current = false;
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (!moved.current && Math.abs(dx) < 6) return;
    if (!moved.current) {
      moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    s.lastX = e.clientX;
    s.lastT = e.timeStamp;
    setDrag(dx * DRAG_DEG_PER_PX);
  };

  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    const s = start.current;
    start.current = null;
    if (!s || !moved.current) return;
    const dx = e.clientX - s.x;
    // Speed over the last moment of the drag throws the ring on a little.
    const dt = Math.max(e.timeStamp - s.lastT, 16);
    const fling = ((e.clientX - s.lastX) / dt) * 180;
    const turned = (dx + fling) * DRAG_DEG_PER_PX;
    setStep((st) => st - Math.round(turned / per));
    setDrag(null);
  };

  return {
    active,
    rotation: -step * per + (drag ?? 0),
    dragging: drag !== null,
    go,
    goTo,
    setPaused,
    wasDrag: () => moved.current,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
  };
}
