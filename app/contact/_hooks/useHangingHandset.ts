import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import type { HandsetPose } from "@/app/contact/_hooks/useHandsetModel";
import { CORD_ANCHOR, CORD_REST, getCordPaths } from "@/app/contact/_services/cord.service";
import { HANDSET_BOTTOM, HANDSET_HALF_WIDTH, HANDSET_TOP } from "@/app/contact/_services/handset.service";

/** The handset's box in the drawing's units, hanging from the middle of its top edge. */
const HANDSET_HEIGHT = 400;
export const HANDSET_SIZE = {
  height: HANDSET_HEIGHT,
  width: Math.round((HANDSET_HEIGHT * 2 * HANDSET_HALF_WIDTH) / (HANDSET_TOP - HANDSET_BOTTOM)),
};

/** Gravity, in drawing units per second squared. */
const G = 900;
/** How quickly a swing dies down, and how springy the cord is along its length. */
const SWING_DAMPING = 0.55;
const CORD_STIFFNESS = 55;
const CORD_DAMPING = 6;
/** A faint, steady push, so the resting handset keeps swaying a little. */
const SWAY = 0.32;
/** How far the cord may be squashed or stretched while held. */
const MIN_LENGTH = CORD_REST * 0.55;
const MAX_LENGTH = CORD_REST * 1.4;

type Parts = {
  svg: RefObject<SVGSVGElement | null>;
  back: RefObject<SVGPathElement | null>;
  front: RefObject<SVGPathElement | null>;
  shine: RefObject<SVGPathElement | null>;
  handset: RefObject<SVGGElement | null>;
  /** The 3D handset's canvas, moved to hang from the cord's end. */
  canvas: RefObject<HTMLCanvasElement | null>;
  /** Shared with useHandsetModel, so a swing twists the model. */
  pose: RefObject<HandsetPose>;
};

/**
 * The handset hangs on its cord like a pendulum and sways gently. Grab it
 * and swing it: let go and it swings on, then settles; the cord stretches and
 * squashes as it moves. Draws straight into the SVG (no re-renders), and only
 * runs while on screen. With reduced motion it hangs still, and a dropped
 * handset simply returns.
 */
export function useHangingHandset(parts: Parts, prefersReducedMotion: boolean) {
  const state = useRef({ angle: 0, spin: 0, length: CORD_REST, stretch: 0 });
  const held = useRef<{ dx: number; dy: number; x: number; y: number; vx: number; vy: number; t: number } | null>(null);

  const draw = (x: number, y: number, angle: number) => {
    const paths = getCordPaths([x, y]);
    parts.back.current?.setAttribute("d", paths.back);
    parts.front.current?.setAttribute("d", paths.front);
    parts.shine.current?.setAttribute("d", paths.front);
    const turn = ((-angle * 180) / Math.PI).toFixed(2);
    parts.handset.current?.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn})`);

    // The canvas sits in the same box as the drawing: scale drawing units to
    // CSS pixels and hang it from the middle of its top edge.
    const svg = parts.svg.current;
    const canvas = parts.canvas.current;
    const box = canvas?.parentElement;
    if (!svg || !canvas || !box) return;
    const svgBox = svg.getBoundingClientRect();
    const parentBox = box.getBoundingClientRect();
    // On big screens the page is zoomed (globals.css, --page-zoom). Measured
    // boxes may then come back in zoomed pixels while the canvas is placed in
    // CSS pixels, so the handset would drift off the cord: undo the zoom.
    const zoom = box.clientWidth > 0 ? parentBox.width / box.clientWidth : 1;
    const svgWidth = svgBox.width / zoom;
    const svgHeight = svgBox.height / zoom;
    // The viewBox is fitted into the box ("meet"), centred.
    const unit = Math.min(svgWidth / 300, svgHeight / 560);
    const offsetX = (svgWidth - 300 * unit) / 2;
    const offsetY = (svgHeight - 560 * unit) / 2;
    const width = HANDSET_SIZE.width * unit;
    canvas.style.setProperty("width", `${width}px`);
    canvas.style.setProperty("height", `${HANDSET_SIZE.height * unit}px`);
    const left = (svgBox.left - parentBox.left) / zoom + offsetX + x * unit - width / 2;
    const top = (svgBox.top - parentBox.top) / zoom + offsetY + y * unit;
    canvas.style.setProperty("transform", `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) rotate(${turn}deg)`);
  };

  const endOf = (angle: number, length: number) =>
    [CORD_ANCHOR[0] + length * Math.sin(angle), CORD_ANCHOR[1] + length * Math.cos(angle)] as const;

  useEffect(() => {
    const svg = parts.svg.current;
    if (!svg) return;
    const [x0, y0] = endOf(0, CORD_REST);
    draw(x0, y0, 0);
    if (prefersReducedMotion) return;

    let frame = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;
      const s = state.current;
      if (held.current) {
        const h = held.current;
        draw(h.x, h.y, s.angle);
      } else {
        const t = now / 1000;
        const accel =
          -(G / s.length) * Math.sin(s.angle) -
          (2 * s.stretch * s.spin) / s.length -
          SWING_DAMPING * s.spin +
          SWAY * Math.sin(t * 1.1);
        s.spin += accel * dt;
        Object.assign(parts.pose.current, { spin: s.spin });
        s.angle = Math.max(-1.3, Math.min(1.3, s.angle + s.spin * dt));
        s.stretch += (-CORD_STIFFNESS * (s.length - CORD_REST) - CORD_DAMPING * s.stretch) * dt;
        s.length = Math.max(MIN_LENGTH, Math.min(MAX_LENGTH, s.length + s.stretch * dt));
        const [x, y] = endOf(s.angle, s.length);
        draw(x, y, s.angle);
      }
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(svg);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
    // The refs are stable; only reduced motion changes the set-up.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  /** A pointer position in the drawing's units. */
  const toDrawing = (event: PointerEvent) => {
    const matrix = parts.svg.current?.getScreenCTM()?.inverse();
    if (!matrix) return null;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
    return { x: p.x, y: p.y };
  };

  /** Keeps a held handset within reach of the cord. */
  const place = (x: number, y: number) => {
    const dx = x - CORD_ANCHOR[0];
    const dy = Math.max(20, y - CORD_ANCHOR[1]);
    const length = Math.max(MIN_LENGTH, Math.min(MAX_LENGTH, Math.hypot(dx, dy)));
    const angle = Math.atan2(dx, dy);
    return { angle, length, x: CORD_ANCHOR[0] + length * Math.sin(angle), y: CORD_ANCHOR[1] + length * Math.cos(angle) };
  };

  const release = () => {
    const h = held.current;
    if (!h) return;
    held.current = null;
    const s = state.current;
    if (prefersReducedMotion) {
      Object.assign(s, { angle: 0, spin: 0, length: CORD_REST, stretch: 0 });
      const [x, y] = endOf(0, CORD_REST);
      draw(x, y, 0);
      return;
    }
    // Carry the hand's speed into the swing.
    const radial = [Math.sin(s.angle), Math.cos(s.angle)];
    const tangent = [Math.cos(s.angle), -Math.sin(s.angle)];
    s.spin = Math.max(-6, Math.min(6, (h.vx * tangent[0] + h.vy * tangent[1]) / s.length));
    s.stretch = Math.max(-600, Math.min(600, h.vx * radial[0] + h.vy * radial[1]));
  };

  const handsetProps = {
    onPointerDown: (event: PointerEvent<SVGGElement>) => {
      const p = toDrawing(event);
      if (!p) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      const s = state.current;
      const [x, y] = endOf(s.angle, s.length);
      held.current = { dx: x - p.x, dy: y - p.y, x, y, vx: 0, vy: 0, t: performance.now() };
    },
    onPointerMove: (event: PointerEvent<SVGGElement>) => {
      const h = held.current;
      const p = toDrawing(event);
      if (!h || !p) return;
      const at = place(p.x + h.dx, p.y + h.dy);
      const now = performance.now();
      const dt = Math.max(0.008, (now - h.t) / 1000);
      // Smoothed hand speed, for the throw on release.
      h.vx = h.vx * 0.6 + ((at.x - h.x) / dt) * 0.4;
      h.vy = h.vy * 0.6 + ((at.y - h.y) / dt) * 0.4;
      Object.assign(h, { x: at.x, y: at.y, t: now });
      Object.assign(state.current, { angle: at.angle, length: at.length });
      if (prefersReducedMotion) draw(at.x, at.y, at.angle);
    },
    onPointerUp: release,
    onPointerCancel: release,
  };

  return { handsetProps };
}
