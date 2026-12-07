import { useEffect, type RefObject } from "react";
import { Camera, Geometry, Mat3, Mesh, Plane, Program, Quat, Renderer, Sphere, Transform, Vec3 } from "ogl";
import {
  BODY_FRAGMENT,
  BODY_VERTEX,
  POINTS_FRAGMENT,
  POINTS_VERTEX,
  WING_FRAGMENT,
  WING_VERTEX,
} from "@/app/(home)/_services/butterfly.service";

/*
 * The home page butterfly: a WebGL scene on a fixed, full-window canvas.
 *
 * It flies toward a target that depends on where the visitor is:
 * - in the hero it follows the pointer, or wanders around the headline;
 * - further down it lands on the nearest `[data-perch]` element
 *   ("start" = its top-left corner, "end" = its top-right corner,
 *   "top" = the middle of its top edge).
 * A trail of glowing pollen follows it, and pollen drifts in the hero.
 * With reduced motion it is drawn once, resting in the hero, and never moves.
 */

const FOV = 35;
const CAMERA_Z = 10;
const TRAIL_SIZE = 220;
const POLLEN_SIZE = 260;
/** Pointer input counts as "following" for this long after the last move. */
const POINTER_MS = 2500;

type Perch = { el: HTMLElement; kind: string };

/** Where it roams in each hero scene, as fractions of the window (x, y). */
const HERO_SCENE_SPOTS: [number, number][] = [
  [0.66, 0.42], // beside the headline
  [0.84, 0.42], // beside the centred story
];

/**
 * The top of the hero's frame. The hero is taller than the window and its
 * frame is pinned, so the frame's top is the section's top until pinning
 * starts, 0 while pinned, and follows the section's bottom after.
 */
function frameTop(rect: DOMRect, vh: number) {
  return rect.top > 0 ? rect.top : Math.min(0, rect.bottom - vh);
}

export function useButterflyScene(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 700px)").matches;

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
      return; // No WebGL: the page works the same without the butterfly.
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);

    const camera = new Camera(gl, { fov: FOV, near: 0.1, far: 60 });
    camera.position.set(0, 0, CAMERA_Z);
    const scene = new Transform();

    // ---------- Butterfly ----------

    const butterfly = new Transform();
    butterfly.setParent(scene);

    const time = { value: 0 };
    const flap = { value: 0.4 };
    const wingGeometry = new Plane(gl, { width: 1, height: 2, widthSegments: 18, heightSegments: 24 });
    for (const side of [1, -1]) {
      const program = new Program(gl, {
        vertex: WING_VERTEX,
        fragment: WING_FRAGMENT,
        uniforms: { uFlap: flap, uTime: time, uSide: { value: side } },
        transparent: true,
        cullFace: false,
      });
      new Mesh(gl, { geometry: wingGeometry, program }).setParent(butterfly);
    }

    const bodyProgram = new Program(gl, { vertex: BODY_VERTEX, fragment: BODY_FRAGMENT });
    const sphere = new Sphere(gl, { radius: 1, widthSegments: 16, heightSegments: 12 });
    const body = new Mesh(gl, { geometry: sphere, program: bodyProgram });
    body.scale.set(0.055, 0.05, 0.62);
    body.position.z = -0.1;
    const head = new Mesh(gl, { geometry: sphere, program: bodyProgram });
    head.scale.set(0.075);
    head.position.z = 0.55;
    // Antennae: two thin, stretched spheres angled forward and out.
    for (const side of [1, -1]) {
      const antenna = new Mesh(gl, { geometry: sphere, program: bodyProgram });
      antenna.scale.set(0.012, 0.012, 0.3);
      antenna.position.set(0.09 * side, 0.06, 0.82);
      antenna.rotation.set(-0.35, 0.32 * side, 0);
      antenna.setParent(butterfly);
    }
    body.setParent(butterfly);
    head.setParent(butterfly);

    // ---------- Pollen trail and ambient pollen ----------

    const pointsProgram = (size: number, drift: number) =>
      new Program(gl, {
        vertex: POINTS_VERTEX,
        fragment: POINTS_FRAGMENT,
        uniforms: {
          uTime: time,
          uSize: { value: size * renderer.dpr },
          uDrift: { value: drift },
          uOpacity: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
      });

    const trailPos = new Float32Array(TRAIL_SIZE * 3);
    const trailData = new Float32Array(TRAIL_SIZE * 2);
    const trailVel = new Float32Array(TRAIL_SIZE * 3);
    for (let i = 0; i < TRAIL_SIZE; i++) trailData[i * 2 + 1] = Math.random();
    const trailGeometry = new Geometry(gl, {
      position: { size: 3, data: trailPos },
      data: { size: 2, data: trailData },
    });
    const trail = new Mesh(gl, { mode: gl.POINTS, geometry: trailGeometry, program: pointsProgram(90, 0) });
    trail.setParent(scene);

    const pollenCount = small ? POLLEN_SIZE / 2 : POLLEN_SIZE;
    const pollenPos = new Float32Array(pollenCount * 3);
    const pollenData = new Float32Array(pollenCount * 2);
    for (let i = 0; i < pollenCount; i++) {
      pollenPos.set([(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 8 - 1], i * 3);
      pollenData.set([0.35 + Math.random() * 0.65, Math.random()], i * 2);
    }
    const pollenProgram = pointsProgram(60, 1);
    const pollen = new Mesh(gl, {
      mode: gl.POINTS,
      geometry: new Geometry(gl, {
        position: { size: 3, data: pollenPos },
        data: { size: 2, data: pollenData },
      }),
      program: pollenProgram,
    });
    pollen.setParent(scene);

    // ---------- Screen to world ----------

    let viewW = 1;
    let viewH = 1;
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.perspective({ aspect: window.innerWidth / window.innerHeight });
      viewH = 2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360);
      viewW = viewH * camera.aspect;
      // A constant size on screen: about 120px across the wings (85px on phones).
      const unitsPerPx = viewH / window.innerHeight;
      butterfly.scale.set(((small ? 85 : 120) / 2) * unitsPerPx);
    };
    resize();

    const toWorld = (px: number, py: number, out: Vec3) =>
      out.set((px / window.innerWidth - 0.5) * viewW, -(py / window.innerHeight - 0.5) * viewH, 0);

    // ---------- Where it wants to be ----------

    const perches: Perch[] = Array.from(document.querySelectorAll<HTMLElement>("[data-perch]")).map((el) => ({
      el,
      kind: el.dataset.perch ?? "end",
    }));

    const pointer = { x: 0, y: 0, at: -Infinity };
    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.at = performance.now();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const target = new Vec3();
    /** True while it should settle (on a perch), false while it should roam. */
    let perched = false;

    /** Keeps the target inside the window, clear of the edges. */
    const clampToView = () => {
      const mx = viewW / 2 - (small ? 0.5 : 0.9);
      const my = viewH / 2 - 0.7;
      target.x = Math.max(-mx, Math.min(mx, target.x));
      target.y = Math.max(-my, Math.min(my, target.y));
    };

    const findTarget = (t: number) => {
      const vh = window.innerHeight;
      let best: Perch | null = null;
      let bestScore = Infinity;
      for (const perch of perches) {
        const r = perch.el.getBoundingClientRect();
        // Off screen, or hidden (a hidden element has no size).
        if (r.bottom < 0 || r.top > vh || r.width === 0) continue;
        const top = perch.kind === "hero" ? frameTop(r, vh) + vh * 0.3 : r.top;
        if (perch.kind === "hero" && top < -vh * 0.4) continue;
        const score = Math.abs(top - vh * 0.38);
        if (score < bestScore) {
          bestScore = score;
          best = perch;
        }
      }

      if (!best || best.kind === "hero") {
        perched = false;
        const heroTop = best ? frameTop(best.el.getBoundingClientRect(), vh) : 0;
        const [sx, sy] = HERO_SCENE_SPOTS[Number(best?.el.dataset.scene ?? 0)] ?? HERO_SCENE_SPOTS[0];
        if (performance.now() - pointer.at < POINTER_MS) {
          // Stay a little behind and above the pointer, so it never sits under it.
          toWorld(pointer.x + 40, pointer.y - 50, target);
          target.z = 0.8;
        } else {
          // A slow figure-of-eight around the scene's spot. On phones the text
          // fills the hero, so it keeps to the space at the top right.
          toWorld(window.innerWidth * (small ? 0.74 : sx), heroTop + vh * (small ? 0.2 : sy), target);
          target.x += Math.sin(t * 0.37) * viewW * (small ? 0.1 : 0.15);
          target.y += Math.sin(t * 0.74) * viewH * (small ? 0.05 : 0.13);
          target.z = Math.sin(t * 0.21) * 1.6;
        }
        clampToView();
        return;
      }

      perched = true;
      const r = best.el.getBoundingClientRect();
      const x =
        best.kind === "start"
          ? r.left + 10
          : best.kind === "top"
            ? r.left + r.width * 0.62
            : Math.min(r.right + 30, window.innerWidth - 50);
      // Never under the site header.
      toWorld(x, Math.max(r.top - 6, 130), target);
      target.y += Math.sin(t * 1.6) * 0.05;
      target.z = 0.6;
      clampToView();
    };

    // ---------- Flight ----------

    const pos = new Vec3(viewW * 0.7, -viewH * 0.8, 2);
    const vel = new Vec3(-1.2, 2.4, 0);
    const heading = new Vec3(0, 1, 0);
    const prevVel = new Vec3();
    const tmp = new Vec3();
    const up = new Vec3();
    const right = new Vec3();
    const basis = new Mat3();
    const bank = new Quat();
    let flapPhase = 0;
    let bankAngle = 0;
    let emitCarry = 0;
    let trailHead = 0;

    const orient = (dt: number) => {
      const speed = vel.len();
      // Heading follows the velocity; when hovering it turns to face up the page.
      tmp.copy(vel).scale(1 / Math.max(speed, 1e-4));
      const along = Math.min(speed / 1.4, 1);
      tmp.x = tmp.x * along;
      tmp.y = tmp.y * along + (1 - along);
      tmp.z = tmp.z * along * 0.6;
      tmp.normalize();
      heading.lerp(tmp, Math.min(1, dt * 5)).normalize();

      // Its back faces the viewer, tipped up a little, so the wings stay in view.
      up.set(0, 0.35, 1);
      up.sub(tmp.copy(heading).scale(up.dot(heading))).normalize();
      right.cross(up, heading);
      // prettier-ignore
      basis.set(
        right.x, right.y, right.z,
        up.x, up.y, up.z,
        heading.x, heading.y, heading.z,
      );
      butterfly.quaternion.fromMatrix3(basis);

      // Bank into turns: the sideways part of the change in velocity.
      tmp.copy(vel).sub(prevVel).scale(1 / Math.max(dt, 1e-3));
      const lateral = tmp.dot(right);
      bankAngle += (Math.max(-0.9, Math.min(0.9, -lateral * 0.08)) - bankAngle) * Math.min(1, dt * 6);
      bank.fromAxisAngle(new Vec3(0, 0, 1), bankAngle);
      butterfly.quaternion.multiply(bank);
      prevVel.copy(vel);
    };

    const emit = (dt: number, speed: number) => {
      emitCarry += dt * (14 + speed * 28);
      while (emitCarry >= 1) {
        emitCarry -= 1;
        const i = trailHead;
        trailHead = (trailHead + 1) % TRAIL_SIZE;
        trailPos.set(
          [pos.x + (Math.random() - 0.5) * 0.25, pos.y + (Math.random() - 0.5) * 0.25, pos.z + (Math.random() - 0.5) * 0.2],
          i * 3,
        );
        trailVel.set(
          [-vel.x * 0.12 + (Math.random() - 0.5) * 0.35, -vel.y * 0.12 + (Math.random() - 0.5) * 0.35 - 0.1, (Math.random() - 0.5) * 0.2],
          i * 3,
        );
        trailData[i * 2] = 1;
      }
      for (let i = 0; i < TRAIL_SIZE; i++) {
        const life = trailData[i * 2];
        if (life <= 0) continue;
        trailData[i * 2] = Math.max(0, life - dt * 0.65);
        trailPos[i * 3] += trailVel[i * 3] * dt;
        trailPos[i * 3 + 1] += trailVel[i * 3 + 1] * dt;
        trailPos[i * 3 + 2] += trailVel[i * 3 + 2] * dt;
      }
      trailGeometry.attributes.position.needsUpdate = true;
      trailGeometry.attributes.data.needsUpdate = true;
    };

    const step = (t: number, dt: number) => {
      findTarget(t);

      // A spring toward the target, plus a flutter that never quite stops.
      const stiffness = perched ? 7 : 4.2;
      const damping = perched ? 4.6 : 2.4;
      tmp.copy(target).sub(pos).scale(stiffness);
      tmp.x += Math.sin(t * 2.7) * 0.9 + Math.sin(t * 6.1) * 0.5;
      tmp.y += Math.cos(t * 2.1) * 0.9 + Math.sin(t * 7.3) * 0.6;
      tmp.sub(new Vec3().copy(vel).scale(damping));
      vel.add(tmp.scale(dt));
      const speed = vel.len();
      if (speed > 9) vel.scale(9 / speed);
      pos.add(tmp.copy(vel).scale(dt));
      butterfly.position.copy(pos);

      // Fast, wide beats while flying; slow, lazy ones while resting. In
      // easy flight it glides now and then, wings held open, as real ones do.
      const effort = Math.min(speed / 3, 1);
      const glide = perched ? 0 : (1 - effort) * Math.max(0, Math.sin(time.value * 0.9) * 1.6 - 0.6);
      const glideHold = Math.min(glide, 1);
      flapPhase += dt * (perched ? 7 + effort * 18 : 15 + effort * 14) * (1 - 0.85 * glideHold);
      const amplitude = (perched ? 0.35 + effort * 0.6 : 0.75 + effort * 0.25) * (1 - 0.8 * glideHold);
      flap.value = 0.4 - 0.25 * glideHold + amplitude * Math.sin(flapPhase);

      orient(dt);
      emit(dt, speed);

      // The ambient pollen belongs to the hero: it rises and fades as you scroll away.
      const scrolled = Math.min(window.scrollY / window.innerHeight, 1.5);
      pollen.position.y = scrolled * viewH * 0.5;
      pollenProgram.uniforms.uOpacity.value = Math.max(0, 1 - scrolled);
    };

    // The shaders move vertices and the trail starts empty, so stored bounds would mislead culling.
    scene.traverse((node) => {
      if (node instanceof Mesh) node.frustumCulled = false;
    });

    const render = () => renderer.render({ scene, camera });

    if (reduceMotion) {
      // One still frame: resting on the right of the hero, wings half open.
      toWorld(window.innerWidth * (small ? 0.7 : 0.74), window.innerHeight * 0.45, pos);
      butterfly.position.copy(pos);
      vel.set(0, 0, 0);
      flap.value = 0.5;
      orient(1);
      trail.visible = false;
      render();
      const onResize = () => {
        resize();
        render();
      };
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onPointer);
        };
    }

    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      time.value = now / 1000;
      step(time.value, dt);
      render();
    };
    frame = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [canvasRef]);
}
