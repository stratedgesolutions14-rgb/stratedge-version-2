import { useEffect, useRef, type RefObject } from "react";
import { Box, Camera, Mesh, Plane, Program, Renderer, Transform } from "ogl";
import {
  BEAM_FRAGMENT,
  BEAM_VERTEX,
  BUILD_FRAGMENT,
  BUILD_SLAB,
  BUILD_VERTEX,
} from "@/app/(home)/_services/heroBuild.service";

/*
 * The hero's "From Imagination to Implementation" panel (shaders in
 * heroBuild.service). For each service in turn:
 *
 *   1. the blueprint sketch draws itself in, left to right;
 *   2. a beam of light sweeps down the panel, building the real thing;
 *   3. it holds, finished, then clears for the next service.
 *
 * Drag up and down to move the beam yourself. A click skips to the next
 * service. The panel leans toward the pointer and sways a little.
 * With reduced motion each service is shown finished, and a click moves on.
 */

const FOV = 30;
const CAMERA_Z = 5.5;
const TILT = 0.78;
/** Seconds for each step. */
const TIMES = { sketch: 1.3, wait: 0.5, build: 2.0, hold: 3.0, clear: 0.45 };
/** Pixels of drag for a full sweep. */
const DRAG_SWEEP = 240;

type Phase = "sketch" | "wait" | "build" | "hold" | "clear";

/**
 * @param scenes each service's drawing, as its index in BUILD_SCENES, in the order shown
 * @param onChange told which service is showing (an index into scenes) and whether it is built
 */
export function useHeroBuild(
  stageRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  scenes: number[],
  onChange: (index: number, built: boolean) => void,
) {
  // Kept in refs so the scene is not rebuilt when the caller re-renders.
  const scenesRef = useRef(scenes);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    scenesRef.current = scenes;
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        canvas,
        alpha: true,
        premultipliedAlpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio, 2),
      });
    } catch {
      stage.dataset.fallback = ""; // No WebGL: CSS shows a still panel instead.
      return;
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);

    const camera = new Camera(gl, { fov: FOV, near: 0.1, far: 50 });
    camera.position.set(0, 0, CAMERA_Z);
    const scene = new Transform();

    // lean (toward the pointer) wraps tilt (looking down on the panel), which
    // wraps panel (swaying on its own upright axis).
    const lean = new Transform();
    lean.setParent(scene);
    const tilt = new Transform();
    tilt.rotation.x = TILT;
    tilt.setParent(lean);
    const panel = new Transform();
    panel.setParent(tilt);

    const uniforms = {
      uScene: { value: scenesRef.current[0] ?? 0 },
      uTime: { value: 0 },
      uSketch: { value: 0 },
      uBuild: { value: 0 },
      uFade: { value: 1 },
      uSize: { value: [BUILD_SLAB.width, BUILD_SLAB.depth] },
    };
    const slab = new Mesh(gl, {
      geometry: new Box(gl, BUILD_SLAB),
      program: new Program(gl, { vertex: BUILD_VERTEX, fragment: BUILD_FRAGMENT, uniforms }),
    });
    slab.setParent(panel);

    const beamSize = [BUILD_SLAB.width * 1.12, 0.22];
    const beamStrength = { value: 0 };
    const beam = new Mesh(gl, {
      geometry: new Plane(gl, { width: beamSize[0], height: beamSize[1] }),
      program: new Program(gl, {
        vertex: BEAM_VERTEX,
        fragment: BEAM_FRAGMENT,
        uniforms: { uStrength: beamStrength, uLength: { value: beamSize } },
        transparent: true,
        depthWrite: false,
        cullFace: false,
      }),
    });
    beam.program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    beam.rotation.x = -Math.PI / 2;
    beam.position.y = BUILD_SLAB.height / 2 + 0.006;
    beam.setParent(panel);

    // ---------- The sequence ----------

    let index = 0;
    let phase: Phase = "sketch";
    let timer = 0;
    let reported = "";
    const state = { sketch: 0, build: 0, fade: 1 };

    const report = () => {
      const built = state.build >= 1;
      const key = `${index}:${built}`;
      if (key === reported) return;
      reported = key;
      onChangeRef.current(index, built);
    };

    const show = (next: number) => {
      const count = Math.max(scenesRef.current.length, 1);
      index = ((next % count) + count) % count;
      uniforms.uScene.value = scenesRef.current[index] ?? 0;
      state.fade = 1;
      if (reduceMotion) {
        state.sketch = 1;
        state.build = 1;
        phase = "hold";
      } else {
        state.sketch = 0;
        state.build = 0;
        phase = "sketch";
      }
      timer = 0;
      report();
    };
    show(0);

    const advance = (dt: number, held: boolean) => {
      if (reduceMotion) return;
      timer += dt;
      if (phase === "sketch") {
        state.sketch = Math.min(1, state.sketch + dt / TIMES.sketch);
        if (state.sketch >= 1) [phase, timer] = ["wait", 0];
      } else if (phase === "wait") {
        if (timer >= TIMES.wait) [phase, timer] = ["build", 0];
      } else if (phase === "build") {
        if (!held) state.build = Math.min(1, state.build + dt / TIMES.build);
        if (state.build >= 1 && !held) [phase, timer] = ["hold", 0];
      } else if (phase === "hold") {
        if (timer >= TIMES.hold) [phase, timer] = ["clear", 0];
      } else {
        state.fade = Math.max(0, state.fade - dt / TIMES.clear);
        if (state.fade <= 0) show(index + 1);
      }
    };

    // ---------- Size ----------

    const resize = () => {
      renderer.setSize(stage.clientWidth, stage.clientHeight);
      camera.perspective({ aspect: stage.clientWidth / stage.clientHeight });
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    // ---------- Pointer ----------

    const leanTarget = { x: 0, y: 0 };
    const drag = { active: false, id: -1, y: 0, moved: 0 };

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      leanTarget.x = ((e.clientY - r.top) / r.height - 0.5) * 0.25;
      leanTarget.y = ((e.clientX - r.left) / r.width - 0.5) * 0.4;
      if (!drag.active || e.pointerId !== drag.id) return;
      const dy = e.clientY - drag.y;
      drag.y = e.clientY;
      drag.moved += Math.abs(dy);
      if (drag.moved < 4) return;
      // Dragging takes over the beam: the sketch is shown whole, the beam follows.
      state.sketch = 1;
      state.fade = 1;
      phase = "build";
      state.build = Math.min(1, Math.max(0, state.build + dy / DRAG_SWEEP));
      report();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag.active = true;
      drag.id = e.pointerId;
      drag.y = e.clientY;
      drag.moved = 0;
      stage.setPointerCapture(e.pointerId);
      stage.dataset.dragging = "";
      stage.dataset.played = "";
    };

    const onUp = (e: PointerEvent) => {
      if (!drag.active || e.pointerId !== drag.id) return;
      drag.active = false;
      delete stage.dataset.dragging;
      if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
      if (drag.moved < 4) {
        // A click: on to the next service.
        if (reduceMotion) show(index + 1);
        else [phase, timer] = ["clear", 0];
      } else if (state.build >= 1) {
        [phase, timer] = ["hold", 0];
      }
    };

    const onLeave = () => {
      leanTarget.x = 0;
      leanTarget.y = 0;
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", onLeave);

    // ---------- Loop ----------

    let pop = 0;
    let wasBuilt = false;
    const step = (dt: number, now: number) => {
      advance(dt, drag.active);
      report();

      const ease = Math.min(1, dt * 3);
      lean.rotation.x += (leanTarget.x - lean.rotation.x) * ease;
      lean.rotation.y += (leanTarget.y - lean.rotation.y) * ease;

      const built = state.build >= 1;
      if (built && !wasBuilt && !reduceMotion) pop = 1;
      wasBuilt = built;
      pop *= Math.exp(-dt * 4);

      if (!reduceMotion) {
        panel.rotation.y = Math.sin(now * 0.00035) * 0.22;
        panel.position.y = Math.sin(now * 0.0009) * 0.04;
        uniforms.uTime.value = now / 1000;
      }
      panel.scale.set(1 + pop * 0.035);

      uniforms.uSketch.value = state.sketch;
      uniforms.uBuild.value = state.build;
      uniforms.uFade.value = state.fade;

      // The beam's bar rides the sweep line, lit only while it is sweeping.
      const sweeping = state.build > 0.001 && state.build < 0.999;
      beamStrength.value += ((sweeping ? 1 : 0) - beamStrength.value) * Math.min(1, dt * 10);
      beam.position.z = BUILD_SLAB.depth / 2 - (1 - state.build * 1.04) * BUILD_SLAB.depth;
    };

    let frame = 0;
    let last = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - (last || now)) / 1000, 1 / 20);
      last = now;
      step(dt, now);
      renderer.render({ scene, camera });
    };
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    visible.observe(stage);
    step(0, performance.now());
    renderer.render({ scene, camera });

    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      observer.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [stageRef, canvasRef]);
}
