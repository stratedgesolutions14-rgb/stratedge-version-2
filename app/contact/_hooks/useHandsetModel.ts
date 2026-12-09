import { useEffect, type RefObject } from "react";
import { Camera, Cylinder, Geometry, Mesh, Path, Program, Renderer, Sphere, Transform, Tube, Vec3 } from "ogl";
import {
  BOOT_BASE,
  CUP_Y,
  HANDSET_BOTTOM,
  HANDSET_FRAGMENT,
  HANDSET_HALF_WIDTH,
  HANDSET_TOP,
  HANDSET_VERTEX,
  buildCup,
} from "@/app/contact/_services/handset.service";

/** How the handset is swinging, written by useHangingHandset each frame. */
export type HandsetPose = { spin: number };

/** Turned three-quarters, so both cups and their grilles show. */
const BASE_TURN = -0.75;
/** How far each cup tips toward the other, as on a real handset. */
const CUP_TIP = 0.42;

/**
 * Renders a classic landline handset into `canvasRef`: two round cups with
 * grilles joined by a curved handle, in the glossy StratEdge gradient. As it hangs it turns
 * slowly on its cord, and a swing makes it twist further. Every turn is about
 * the point where the cord goes in, so it stays on its cord. Renders once,
 * still, with reduced motion; otherwise animates only while on screen.
 */
export function useHandsetModel(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  pose: RefObject<HandsetPose>,
  prefersReducedMotion: boolean,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new Renderer({ canvas, alpha: true, antialias: true, dpr: Math.min(window.devicePixelRatio, 2) });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);

    const camera = new Camera(gl, {
      left: -HANDSET_HALF_WIDTH,
      right: HANDSET_HALF_WIDTH,
      top: HANDSET_TOP,
      bottom: HANDSET_BOTTOM,
      near: 0.1,
      far: 20,
    });
    camera.position.z = 5;

    const scene = new Transform();
    // The pivot sits at the cord's end; the handset hangs below it.
    const pivot = new Transform();
    pivot.position.set(0, HANDSET_TOP, 0);
    pivot.setParent(scene);
    const handset = new Transform();
    handset.position.set(0.12, -HANDSET_TOP, 0);
    handset.setParent(pivot);

    const plain = new Program(gl, { vertex: HANDSET_VERTEX, fragment: HANDSET_FRAGMENT, cullFace: false });
    const cupProgram = new Program(gl, {
      vertex: `#define CUP\n${HANDSET_VERTEX}`,
      fragment: `#define CUP\n${HANDSET_FRAGMENT}`,
      cullFace: false,
    });

    // The handle: a thick, slightly oval tube curving out to the left.
    const path = new Path();
    path.moveTo(new Vec3(-0.12, CUP_Y + 0.02, 0));
    path.bezierCurveTo(new Vec3(-0.78, 0.5, 0), new Vec3(-0.78, -0.5, 0), new Vec3(-0.12, -CUP_Y - 0.02, 0));
    const handle = new Mesh(gl, {
      geometry: new Tube(gl, { path, radius: 0.22, tubularSegments: 80, radialSegments: 32 }),
      program: plain,
    });
    handle.scale.set(1, 1, 1.3);
    handle.setParent(handset);

    // Round off both ends of the handle so no open tube shows.
    const capGeometry = new Sphere(gl, { radius: 0.22, widthSegments: 32, heightSegments: 20 });
    for (const y of [CUP_Y + 0.02, -CUP_Y - 0.02]) {
      const cap = new Mesh(gl, { geometry: capGeometry, program: plain });
      cap.position.set(-0.12, y, 0);
      cap.scale.set(1, 1, 1.3);
      cap.setParent(handset);
    }

    // The cups: each flares out of an end of the handle, facing right and
    // tipped toward the other.
    const cupData = buildCup();
    const cupGeometry = new Geometry(gl, {
      position: { size: 3, data: cupData.position },
      normal: { size: 3, data: cupData.normal },
      face: { size: 1, data: cupData.face },
      index: { data: cupData.index },
    });
    for (const [y, tip] of [
      [CUP_Y, -CUP_TIP],
      [-CUP_Y, CUP_TIP],
    ]) {
      const holder = new Transform();
      holder.position.set(-0.14, y, 0);
      holder.rotation.z = tip;
      holder.setParent(handset);
      const cup = new Mesh(gl, { geometry: cupGeometry, program: cupProgram });
      cup.rotation.y = Math.PI / 2;
      cup.setParent(holder);
    }

    // The boot where the cord goes in, on the outer end of the mouthpiece.
    const boot = new Mesh(gl, {
      geometry: new Cylinder(gl, {
        radiusTop: 0.05,
        radiusBottom: 0.15,
        height: HANDSET_TOP - BOOT_BASE,
        radialSegments: 24,
      }),
      program: plain,
    });
    boot.position.set(-0.12, (HANDSET_TOP + BOOT_BASE) / 2, 0);
    boot.setParent(handset);

    const resize = () => renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    resize();

    let twist = 0;
    let twistSpeed = 0;
    const render = (t: number, dt: number) => {
      // The cord's lay turns it slowly to and fro; a swing adds a twist.
      const target = 0.3 * Math.sin(t * 0.5) + pose.current.spin * 0.12;
      twistSpeed += ((target - twist) * 6 - twistSpeed * 2.2) * dt;
      twist += twistSpeed * dt;
      pivot.rotation.set(0.12, BASE_TURN + twist, 0);
      renderer.render({ scene, camera });
    };

    if (prefersReducedMotion) {
      render(0, 0);
      return undefined;
    }

    let frame = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;
      render(now / 1000, dt);
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef, pose, prefersReducedMotion]);
}
