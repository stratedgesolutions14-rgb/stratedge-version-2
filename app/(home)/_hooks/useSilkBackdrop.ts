import { useEffect, type RefObject } from "react";
import type { Renderer } from "ogl";
import { whenIdle } from "@/lib/whenIdle";

type Ogl = typeof import("ogl");
type SilkService = typeof import("@/app/(home)/_services/silk.service");

/** The silk folds slowly, so 30 frames a second look the same as 60 at half the work. */
const FRAME_MS = 1000 / 30;

/**
 * Renders the hero's silk on `canvasRef`, sized to the canvas's parent.
 * It ripples away from the pointer. It only draws while on screen, at a reduced
 * resolution (the silk is soft, so it doesn't show). With reduced motion it
 * draws one still frame. Without WebGL the CSS background shows instead.
 * It starts once the page is idle (WebGL is only downloaded then), so the
 * hero's text and buttons are ready first.
 */
export function useSilkBackdrop(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = canvas?.parentElement;
    if (!canvas || !frame) return;

    let stopped = false;
    let stop = () => {};
    const cancelIdle = whenIdle(() => {
      Promise.all([import("ogl"), import("@/app/(home)/_services/silk.service")])
        .then(([ogl, service]) => {
          if (!stopped) stop = startSilk(canvas, frame, ogl, service);
        })
        .catch(() => {}); // Offline or blocked: the CSS background shows instead.
    }, 800);

    return () => {
      stopped = true;
      cancelIdle();
      stop();
    };
  }, [canvasRef]);
}

/** Runs the silk on `canvas` until the returned function is called. */
function startSilk(canvas: HTMLCanvasElement, frame: HTMLElement, ogl: Ogl, service: SilkService): () => void {
  const { Mesh, Program, Renderer, Triangle } = ogl;
  const { SILK_FRAGMENT, SILK_VERTEX } = service;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer: Renderer;
  try {
    renderer = new Renderer({ canvas, dpr: Math.min(window.devicePixelRatio, 2) * 0.6, antialias: false });
  } catch {
    return () => {};
  }
  const gl = renderer.gl;

  const uniforms = {
    uRes: { value: [1, 1] },
    uTime: { value: 0 },
    uPointer: { value: [10, 10] },
    uPointerAmt: { value: 0 },
  };
  const mesh = new Mesh(gl, {
    geometry: new Triangle(gl),
    program: new Program(gl, { vertex: SILK_VERTEX, fragment: SILK_FRAGMENT, uniforms }),
  });

  const resize = () => {
    renderer.setSize(frame.clientWidth, frame.clientHeight);
    uniforms.uRes.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
  };
  resize();

  // The pointer, in the shader's coordinates (see the rotation in SILK_FRAGMENT).
  const pointer = { x: 0, y: 0, at: -Infinity };
  const onPointer = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left - r.width / 2) / r.height;
    pointer.y = -(e.clientY - r.top - r.height / 2) / r.height;
    pointer.at = performance.now();
  };

  const draw = (now: number) => {
    const a = -0.5;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    uniforms.uTime.value = now / 1000;
    uniforms.uPointer.value = [
      (c * pointer.x - s * pointer.y) * 1.7,
      (s * pointer.x + c * pointer.y) * 1.7,
    ];
    // The ripple fades out a couple of seconds after the pointer stops.
    const since = (now - pointer.at) / 1000;
    const goal = since < 1.5 ? 1 : 0;
    uniforms.uPointerAmt.value += (goal - uniforms.uPointerAmt.value) * 0.1;
    renderer.render({ scene: mesh });
  };

  if (reduceMotion) {
    draw(20000);
    const onResize = () => {
      resize();
      draw(20000);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }

  let raf = 0;
  let visible = true;
  let lastDrawn = 0;
  const loop = (now: number) => {
    raf = visible ? requestAnimationFrame(loop) : 0;
    if (now - lastDrawn < FRAME_MS - 2) return;
    lastDrawn = now;
    draw(now);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
  observer.observe(canvas);
  raf = requestAnimationFrame(loop);

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointer);
  };
}
