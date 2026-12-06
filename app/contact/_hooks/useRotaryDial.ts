import { useRef, useState } from "react";
import type { PointerEvent, TransitionEvent } from "react";

/** The digits round the dial, from the finger stop backwards. */
export const DIAL_DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

/** Where the finger stop sits, in degrees clockwise from the top. contact.css places it there too. */
const STOP_DEG = 118;
/** Speed of a keyboard pull, and of the spring back (slow and even, like the governor of a real dial). */
const PULL_MS_PER_DEG = 3;
const RETURN_MS_PER_DEG = 4.5;
/** A pull within this many degrees of the stop counts as reaching it. */
const STOP_SLACK_DEG = 10;
const MAX_DIGITS = 12;

type Phase = "idle" | "drag" | "pull" | "return";

/** Angle of hole `i`, in degrees clockwise from the top (contact.css uses the same formula). */
function holeAngle(i: number) {
  return 60 - i * 28;
}

/** How far the wheel turns before hole `i` meets the finger stop: least for 1, most for 0. */
function travelOf(i: number) {
  return (((STOP_DEG - holeAngle(i)) % 360) + 360) % 360;
}

/** Pointer angle around a centre, in degrees clockwise from the top. */
function angleAround(x: number, y: number, cx: number, cy: number) {
  return (Math.atan2(x - cx, cy - y) * 180) / Math.PI;
}

/**
 * A working rotary dial. Drag a hole clockwise to the finger stop and let go:
 * the wheel springs back and the digit is dialled. It only ever turns when
 * the visitor turns it.
 *
 * Nothing is timed in JavaScript: each pull and return is a CSS transition,
 * and the next step starts when it ends.
 *
 * `numbers` are the complete numbers: dialling on after one starts afresh,
 * as if the line had been hung up.
 */
export function useRotaryDial(numbers: string[], prefersReducedMotion: boolean) {
  const [wheel, setWheel] = useState({ deg: 0, ms: 0 });
  const [phase, setPhase] = useState<Phase>("idle");
  const [dialed, setDialed] = useState("");
  // The hole on its way to the stop; null once its digit should no longer count.
  const pulling = useRef<number | null>(null);
  const drag = useRef<{ index: number; last: number; total: number; cx: number; cy: number } | null>(
    null,
  );

  const addDigit = (digit: string) =>
    setDialed((prev) => (numbers.includes(prev) ? digit : (prev + digit).slice(0, MAX_DIGITS)));

  const pull = (index: number) => {
    pulling.current = index;
    setPhase("pull");
    setWheel({ deg: travelOf(index), ms: travelOf(index) * PULL_MS_PER_DEG });
  };

  const release = (deg: number) => {
    if (deg < 0.5) {
      setWheel({ deg: 0, ms: 0 });
      setPhase("idle");
      return;
    }
    setPhase("return");
    setWheel({ deg: 0, ms: deg * RETURN_MS_PER_DEG });
  };

  const onTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (phase === "pull") {
      if (pulling.current !== null) addDigit(DIAL_DIGITS[pulling.current]);
      pulling.current = null;
      release(wheel.deg);
    } else if (phase === "return") {
      setPhase("idle");
    }
  };

  /** One digit from the keyboard: the hole's button was pressed with Enter or Space. */
  const dialDigit = (index: number) => {
    if (phase !== "idle") return;
    if (prefersReducedMotion) {
      addDigit(DIAL_DIGITS[index]);
      return;
    }
    pull(index);
  };

  const clear = () => setDialed("");

  const wheelProps = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      const hole = (event.target as HTMLElement).closest<HTMLElement>("[data-hole]");
      if (!hole || phase !== "idle") return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      const box = event.currentTarget.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      drag.current = {
        index: Number(hole.dataset.hole),
        last: angleAround(event.clientX, event.clientY, cx, cy),
        total: 0,
        cx,
        cy,
      };
      setPhase("drag");
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const current = drag.current;
      if (!current) return;
      // Keep the hanging dial from swaying while it is being dialled.
      event.stopPropagation();
      const angle = angleAround(event.clientX, event.clientY, current.cx, current.cy);
      const delta = ((angle - current.last + 540) % 360) - 180;
      current.last = angle;
      // Clockwise only, and no further than the finger stop.
      current.total = Math.max(0, Math.min(travelOf(current.index), current.total + delta));
      setWheel({ deg: current.total, ms: 0 });
    },
    onPointerUp: () => {
      const current = drag.current;
      if (!current) return;
      drag.current = null;
      if (current.total >= travelOf(current.index) - STOP_SLACK_DEG) {
        addDigit(DIAL_DIGITS[current.index]);
      }
      release(current.total);
    },
    onPointerCancel: () => {
      const current = drag.current;
      if (!current) return;
      drag.current = null;
      release(current.total);
    },
    onTransitionEnd,
  };

  return {
    wheel,
    dialed,
    isBusy: phase !== "idle",
    isDragging: phase === "drag",
    wheelProps,
    dialDigit,
    clear,
  };
}
