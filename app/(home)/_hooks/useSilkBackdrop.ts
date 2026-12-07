import { useEffect, type RefObject } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import { SILK_FRAGMENT, SILK_VERTEX } from "@/app/(home)/_services/silk.service";

/**
 * Renders the hero's silk on `canvasRef`, sized to the canvas's parent.
 * It follows the hero's scroll progress (`--p`, set by useHeroScenes) and
 * ripples away from the pointer. It only draws while on screen, at a reduced
 * resolution (the silk is soft, so it doesn't show). With reduced motion it
 * draws one still frame. Without WebGL the CSS background shows instead.
 */
export function useSilkBackdrop(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = canvas?.parentElement;
    const hero = canvas?.closest<HTMLElement>(".hero");
    if (!canvas || !frame || !hero) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: Renderer;
    try {
      renderer = new Renderer({ canvas, dpr: Math.min(window.devicePixelRatio, 2) * 0.6, antialias: false });
    } catch {
      return;
    }
    const gl = renderer.gl;

    const uniforms = {
      uRes: { value: [1, 1] },
      uTime: { value: 0 },
      uProgress: { value: 0 },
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
      const progress = Number(hero.style.getPropertyValue("--p")) || 0;
      const a = -0.5 + progress * 0.9;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      uniforms.uTime.value = now / 1000;
      uniforms.uProgress.value = progress;
      uniforms.uPointer.value = [
        (c * pointer.x - s * pointer.y + progress * 0.4) * 1.7,
        (s * pointer.x + c * pointer.y - progress * 0.2) * 1.7,
      ];
      // The ripple fades out a couple of seconds after the pointer stops.
      const since = (now - pointer.at) / 1000;
      const goal = since < 1.5 ? 1 : 0;
      uniforms.uPointerAmt.value += (goal - uniforms.uPointerAmt.value) * 0.05;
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
    const loop = (now: number) => {
      raf = visible ? requestAnimationFrame(loop) : 0;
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
  }, [canvasRef]);
}
