import { useEffect, useRef, type RefObject } from "react";
import { whenIdle } from "@/lib/whenIdle";

/** One stroked outline per shape, on a 24-unit grid (lucide's code, lightbulb and target). */
const SHAPES: string[][] = [
  ["M18 16 22 12 18 8", "M6 8 2 12 6 16", "M14.5 4 9.5 20"],
  [
    "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
    "M9 18h6",
    "M10 22h4",
  ],
  [
    "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0",
    "M18 12a6 6 0 1 1-12 0a6 6 0 1 1 12 0",
    "M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0",
  ],
];
/** Each shape's colour; a share of the particles stay white for sparkle. */
const COLORS = ["#ff4d6a", "#f06aa0", "#c58cff"];
const COUNT = 1100;
/** How wide each line of particles is, in grid units (of 24). */
const STROKE = 1.5;

type Particle = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; white: boolean; seed: number };

/** How finely each outline is traced (grid units between traced points). A
 * 1-unit step on the 24-unit grid is far finer than the particles can show
 * (on the smallest circle it strays 0.06 units from the true curve). */
const TRACE_STEP = 1;

/** A path traced into a fine polyline: its points and the distance along it to each. */
type Trace = { xs: number[]; ys: number[]; at: number[]; length: number };

/**
 * Traces one outline into a polyline: one getPointAtLength call per
 * TRACE_STEP of length. That browser call is slow on curves, so it is never
 * made once per particle, and each outline is traced on its own (see
 * useParticleMorph) so no single task runs long.
 */
function trace(d: string): Trace {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  document.body.appendChild(svg);
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", d);
  svg.appendChild(el);
  const total = el.getTotalLength();
  const steps = Math.max(8, Math.ceil(total / TRACE_STEP));
  const xs: number[] = [];
  const ys: number[] = [];
  const at: number[] = [];
  for (let s = 0; s <= steps; s++) {
    const p = el.getPointAtLength((total * s) / steps);
    if (s > 0) at.push(at[s - 1] + Math.hypot(p.x - xs[s - 1], p.y - ys[s - 1]));
    else at.push(0);
    xs.push(p.x);
    ys.push(p.y);
  }
  svg.remove();
  return { xs, ys, at, length: at[at.length - 1] || 0 };
}

/**
 * COUNT points spread evenly along the shape's outlines (on the 24-unit
 * grid) and across a STROKE-wide band, measured on the real curves so
 * circles come out perfectly round.
 */
function sample(traces: Trace[]): [number, number][] {
  const total = traces.reduce((sum, t) => sum + t.length, 0);
  const points: [number, number][] = [];
  let k = 0;
  let seg = 1;
  let before = 0; // length of the outlines before trace k
  for (let i = 0; i < COUNT; i++) {
    const target = ((i + 0.5) / COUNT) * total;
    // The points are in order along the outlines, so the search only moves forward.
    while (k < traces.length - 1 && target - before > traces[k].length) {
      before += traces[k].length;
      k += 1;
      seg = 1;
    }
    const t = traces[k];
    const here = Math.min(Math.max(target - before, 0), t.length);
    while (seg < t.at.length - 1 && t.at[seg] < here) seg += 1;
    const span = t.at[seg] - t.at[seg - 1] || 1;
    const f = (here - t.at[seg - 1]) / span;
    const x = t.xs[seg - 1] + (t.xs[seg] - t.xs[seg - 1]) * f;
    const y = t.ys[seg - 1] + (t.ys[seg] - t.ys[seg - 1]) * f;
    // Spread across the stroke's width, straight out from the curve, so the
    // line has body but circles stay round.
    const tx = t.xs[seg] - t.xs[seg - 1];
    const ty = t.ys[seg] - t.ys[seg - 1];
    const len = Math.hypot(tx, ty) || 1;
    const off = (Math.random() - 0.5) * STROKE;
    points.push([x - (ty / len) * off, y + (tx / len) * off]);
  }
  return points;
}

/**
 * Particles on `canvasRef` that assemble into shape `active` (0 to 2) and
 * swirl across to the next when it changes. They start as scattered dust and
 * gather the first time the canvas is on screen; the pointer pushes them
 * aside. Only draws while on screen; with reduced motion they sit on the
 * shape, redrawn when it changes.
 */
export function useParticleMorph(canvasRef: RefObject<HTMLCanvasElement | null>, active: number) {
  const activeRef = useRef(active);
  const retarget = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    retarget.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Measuring the outlines is slow, so each one is traced only when its
    // shape is first needed, or ahead of that while the browser is idle, one
    // outline per idle slot.
    const traces: (Trace | undefined)[][] = SHAPES.map((paths) => paths.map(() => undefined));
    const traceAt = (i: number, j: number) => (traces[i][j] ??= trace(SHAPES[i][j]));
    const shapes: ([number, number][] | undefined)[] = SHAPES.map(() => undefined);
    const shapeAt = (i: number) => (shapes[i] ??= sample(SHAPES[i].map((_, j) => traceAt(i, j))));
    let cancelIdle = () => {};
    const measureAhead = (i: number, j = 0) => {
      if (i >= SHAPES.length) return;
      cancelIdle = whenIdle(() => {
        traceAt(i, j);
        if (j + 1 < SHAPES[i].length) measureAhead(i, j + 1);
        else measureAhead(i + 1);
      });
    };
    let width = 0;
    let height = 0;
    const particles: Particle[] = Array.from({ length: COUNT }, (_, i) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      tx: 0,
      ty: 0,
      white: i % 4 === 0,
      seed: Math.random() * Math.PI * 2,
    }));

    /** Whether the particles have been sent to a shape yet (not before the section is near). */
    let gathering = reduceMotion;
    const setTargets = () => {
      if (!gathering) return;
      const points = shapeAt(activeRef.current);
      if (!points.length) return;
      const scale = (Math.min(width, height) * 0.78) / 24;
      const ox = width / 2 - 12 * scale;
      const oy = height / 2 - 12 * scale;
      particles.forEach((p, i) => {
        const [x, y] = points[i];
        p.tx = ox + x * scale;
        p.ty = oy + y * scale;
        // A kick outward as the shape breaks, so the change reads as a burst.
        if (!reduceMotion) {
          p.vx += (Math.random() - 0.5) * 14;
          p.vy += (Math.random() - 0.5) * 14;
        }
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const first = width === 0;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) {
        // Scattered dust in a wide ring, to gather from.
        for (const p of particles) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.max(width, height) * (0.45 + Math.random() * 0.5);
          p.x = width / 2 + Math.cos(a) * r;
          p.y = height / 2 + Math.sin(a) * r;
        }
      }
      setTargets();
      if (reduceMotion) for (const p of particles) [p.x, p.y] = [p.tx, p.ty];
    };

    const pointer = { x: -9999, y: -9999 };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      const color = COLORS[activeRef.current];
      const cx = width / 2;
      const cy = height / 2;
      for (const p of particles) {
        if (!reduceMotion) {
          const dx = p.tx + Math.sin(t * 1.3 + p.seed) * 0.6 - p.x;
          const dy = p.ty + Math.cos(t * 1.1 + p.seed) * 0.6 - p.y;
          p.vx += dx * 0.045;
          p.vy += dy * 0.045;
          // A swirl round the centre while far from home.
          const far = Math.min(Math.hypot(dx, dy) / 120, 1);
          p.vx += -(p.y - cy) * 0.004 * far;
          p.vy += (p.x - cx) * 0.004 * far;
          const mx = p.x - pointer.x;
          const my = p.y - pointer.y;
          const md = mx * mx + my * my;
          if (md < 8100) {
            const push = (1 - Math.sqrt(md) / 90) * 2.2;
            const len = Math.sqrt(md) || 1;
            p.vx += (mx / len) * push;
            p.vy += (my / len) * push;
          }
          p.vx *= 0.84;
          p.vy *= 0.84;
          p.x += p.vx;
          p.y += p.vy;
        }
      }
      // Coloured particles first, then the white ones, so the fill colour and
      // opacity are set twice per frame instead of once per particle.
      for (const white of [false, true]) {
        ctx.fillStyle = white ? "#fff" : color;
        ctx.globalAlpha = white ? 0.75 : 0.9;
        for (const p of particles) {
          if (p.white !== white) continue;
          const speed = Math.min(Math.hypot(p.vx, p.vy), 8);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.1 + speed * 0.12 + (white ? 0 : 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    resize();
    retarget.current = () => {
      setTargets();
      if (reduceMotion) {
        for (const p of particles) [p.x, p.y] = [p.tx, p.ty];
        draw(0);
      }
    };

    if (reduceMotion) {
      draw(0);
      const onResize = () => {
        resize();
        draw(0);
      };
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        retarget.current = () => {};
      };
    }

    let frame = 0;
    let visible = false;
    const loop = (now: number) => {
      draw(now / 1000);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !gathering) {
        gathering = true;
        setTargets();
      }
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    measureAhead(0);

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    canvas.addEventListener("pointermove", onPointer);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelIdle();
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      retarget.current = () => {};
    };
  }, [canvasRef]);
}
