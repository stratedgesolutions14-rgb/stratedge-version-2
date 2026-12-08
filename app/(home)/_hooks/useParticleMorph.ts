import { useEffect, useRef, type RefObject } from "react";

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

/**
 * COUNT points spread evenly along the shape's outlines (on the 24-unit
 * grid) and across a STROKE-wide band, measured on the real curves so
 * circles come out perfectly round.
 */
function sample(paths: string[]): [number, number][] {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  const els = paths.map((d) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", d);
    svg.appendChild(el);
    return el;
  });
  document.body.appendChild(svg);
  const lengths = els.map((el) => el.getTotalLength());
  const total = lengths.reduce((sum, n) => sum + n, 0);
  const points: [number, number][] = [];
  for (let i = 0; i < COUNT; i++) {
    let at = ((i + 0.5) / COUNT) * total;
    let k = 0;
    while (k < els.length - 1 && at > lengths[k]) at -= lengths[k++];
    const here = Math.min(at, lengths[k]);
    const pt = els[k].getPointAtLength(here);
    // Spread across the stroke's width, straight out from the curve, so the
    // line has body but circles stay round.
    const ahead = els[k].getPointAtLength(Math.min(here + 0.05, lengths[k]));
    const behind = els[k].getPointAtLength(Math.max(here - 0.05, 0));
    const tx = ahead.x - behind.x;
    const ty = ahead.y - behind.y;
    const len = Math.hypot(tx, ty) || 1;
    const off = (Math.random() - 0.5) * STROKE;
    points.push([pt.x - (ty / len) * off, pt.y + (tx / len) * off]);
  }
  svg.remove();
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
    const shapes = SHAPES.map(sample);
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

    const setTargets = () => {
      const points = shapes[activeRef.current];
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
        const speed = Math.min(Math.hypot(p.vx, p.vy), 8);
        ctx.fillStyle = p.white ? "#fff" : color;
        ctx.globalAlpha = p.white ? 0.75 : 0.9;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1 + speed * 0.12 + (p.white ? 0 : 0.4), 0, Math.PI * 2);
        ctx.fill();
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
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);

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
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      retarget.current = () => {};
    };
  }, [canvasRef]);
}
