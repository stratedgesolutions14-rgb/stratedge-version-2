"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Drags the orb along the route to the milestone. `progress` runs from 0
 * (the first stop) to 1 (the flag); `span` is where the first and last stops
 * sit across the route, as fractions of its width. Pressing anywhere on the
 * route glides the orb there and dragging moves it with the pointer; on
 * release it glides to the nearest stop. The arrow keys step from stop to
 * stop, Home and End go to the ends.
 */
export function useJourneyDrag(area: RefObject<HTMLElement | null>, stopCount: number, span: [number, number]) {
  const legs = stopCount - 1;
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [moved, setMoved] = useState(false);
  const current = useRef(0);
  const held = useRef(false);
  const frame = useRef(0);

  const place = useCallback((p: number) => {
    current.current = p;
    setProgress(p);
  }, []);

  const glideTo = useCallback(
    (target: number) => {
      cancelAnimationFrame(frame.current);
      const from = current.current;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(target - from) < 0.001) {
        place(target);
        return;
      }
      const start = performance.now();
      const duration = 380 + Math.abs(target - from) * 700;
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / duration);
        place(from + (target - from) * (1 - (1 - k) ** 3));
        if (k < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [place],
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const fromPointer = (e: PointerEvent) => {
    const box = area.current?.getBoundingClientRect();
    if (!box) return current.current;
    return clamp(((e.clientX - box.left) / box.width - span[0]) / (span[1] - span[0]));
  };

  const release = () => {
    if (!held.current) return;
    held.current = false;
    setDragging(false);
    glideTo(Math.round(current.current * legs) / legs);
  };

  const pointer = {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      held.current = true;
      setDragging(true);
      setMoved(true);
      glideTo(fromPointer(e));
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (!held.current) return;
      cancelAnimationFrame(frame.current);
      place(fromPointer(e));
    },
    onPointerUp: release,
    onPointerCancel: release,
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const at = Math.round(current.current * legs);
    const to: Record<string, number> = {
      ArrowRight: at + 1,
      ArrowUp: at + 1,
      ArrowLeft: at - 1,
      ArrowDown: at - 1,
      Home: 0,
      End: legs,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    setMoved(true);
    glideTo(Math.min(legs, Math.max(0, to[e.key])) / legs);
  };

  return { progress, dragging, moved, pointer, onKeyDown };
}
