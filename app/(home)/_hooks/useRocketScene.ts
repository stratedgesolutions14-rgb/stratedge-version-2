import { useEffect, type RefObject } from "react";
import { Camera, Geometry, Mesh, Program, Quat, Renderer, Transform, Vec3 } from "ogl";
import {
  BACKWARD,
  EXHAUST_FRAGMENT,
  EXHAUST_VERTEX,
  LOGO_MARK,
  NOSE_AXIS,
  NOZZLE_FLAT,
  NOZZLE_FOLDED,
  ROCKET_FRAGMENT,
  ROCKET_VERTEX,
  getRocketGeometry,
} from "@/app/(home)/_services/rocket.service";

/*
 * The home page rocket: the logo's dart, on a fixed, full-window WebGL canvas.
 *
 * On arrival it sits still, flat, exactly on the dart of the header logo.
 * Scrolling alone moves it: as the page scrolls it folds into a 3D paper dart,
 * takes off and stitches its way down the page: through each section it rides
 * one of the empty margins beside the content, and between sections it swoops
 * across to the other margin, turning round in 3D (all in reverse as you
 * scroll up). It only crosses the content in those quick swoops. Its engine
 * idles when you stop.
 * As the footer comes into view it glides to the big StratEdge logo there and,
 * at the very bottom of the page, unfolds flat onto that logo's dart.
 *
 * The header logo always keeps its own dart; the rocket takes off from it.
 * While it runs, `<html data-rocket>` hides the dart printed in the footer
 * logo (see home.css), so the rocket lands in its place. Without WebGL the
 * attribute is never set and the footer logo stays whole.
 * With reduced motion it simply follows the scroll, with no exhaust or bobbing.
 */

const FOV = 35;
const CAMERA_Z = 10;
const EXHAUST_SIZE = 480;
/** Scrolled this far (in windows), it has left the header and is fully folded. */
const TAKE_OFF_BY = 0.55;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * v * (v * (v * 6 - 15) + 10);

type Mark = { x: number; y: number; size: number };

/** Where the dart of a logo image is on screen, or null when it is not shown. */
function markOf(img: HTMLElement | null): Mark | null {
  if (!img) return null;
  const r = img.getBoundingClientRect();
  if (r.width === 0) return null;
  return { x: r.left + r.width * LOGO_MARK.x, y: r.top + r.height * LOGO_MARK.y, size: r.width * LOGO_MARK.width };
}

export function useRocketScene(canvasRef: RefObject<HTMLCanvasElement | null>) {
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
      return; // No WebGL: the page works the same without the rocket.
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);

    const camera = new Camera(gl, { fov: FOV, near: 0.1, far: 60 });
    camera.position.set(0, 0, CAMERA_Z);
    const scene = new Transform();
    const time = { value: 0 };

    // ---------- Rocket ----------

    const rocket = new Transform();
    rocket.setParent(scene);
    const fold = { value: 0 };
    const opacity = { value: 0 };
    const shape = getRocketGeometry();
    new Mesh(gl, {
      geometry: new Geometry(gl, {
        position: { size: 3, data: shape.flat },
        folded: { size: 3, data: shape.folded },
        normal: { size: 3, data: shape.flatNormal },
        foldedNormal: { size: 3, data: shape.foldedNormal },
        tone: { size: 2, data: shape.tone },
        bary: { size: 3, data: shape.bary },
      }),
      program: new Program(gl, {
        vertex: ROCKET_VERTEX,
        fragment: ROCKET_FRAGMENT,
        uniforms: { uFold: fold, uOpacity: opacity },
        transparent: true,
        cullFace: false,
      }),
    }).setParent(rocket);

    // ---------- Exhaust and engine glow ----------

    const exhaustProgram = () =>
      new Program(gl, {
        vertex: EXHAUST_VERTEX,
        fragment: EXHAUST_FRAGMENT,
        uniforms: { uTime: time, uSize: { value: 1 }, uOpacity: { value: 1 } },
        transparent: true,
        depthWrite: false,
      });

    const exPos = new Float32Array(EXHAUST_SIZE * 3);
    const exData = new Float32Array(EXHAUST_SIZE * 2);
    const exVel = new Float32Array(EXHAUST_SIZE * 3);
    for (let i = 0; i < EXHAUST_SIZE; i++) exData[i * 2 + 1] = Math.random();
    const exGeometry = new Geometry(gl, {
      position: { size: 3, data: exPos },
      data: { size: 2, data: exData },
    });
    const exhaust = exhaustProgram();
    new Mesh(gl, { mode: gl.POINTS, geometry: exGeometry, program: exhaust }).setParent(scene);

    const glowPos = new Float32Array(3);
    const glowData = new Float32Array([0, 0.5]);
    const glowGeometry = new Geometry(gl, {
      position: { size: 3, data: glowPos },
      data: { size: 2, data: glowData },
    });
    const glow = exhaustProgram();
    new Mesh(gl, { mode: gl.POINTS, geometry: glowGeometry, program: glow }).setParent(scene);

    // The shapes morph in the shader and the exhaust starts empty: never cull.
    scene.traverse((node) => {
      if (node instanceof Mesh) node.frustumCulled = false;
    });

    // ---------- Screen to world ----------

    let unitsPerPx = 1;
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.perspective({ aspect: window.innerWidth / window.innerHeight });
      unitsPerPx = (2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360)) / window.innerHeight;
    };
    resize();

    const toWorld = (px: number, py: number, out: Vec3) =>
      out.set((px - window.innerWidth / 2) * unitsPerPx, -(py - window.innerHeight / 2) * unitsPerPx, 0);

    // ---------- Where it should be, from the scroll ----------

    const headerLogo = () => document.querySelector<HTMLElement>("header a[href='/'] img");
    const footerLogo = () => document.querySelector<HTMLElement>(".site-footer__word img");
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".home > section"));
    /** Which way it should face: 1 right, -1 left. */
    let heading = 1;

    /** Target on screen (px) and size (px); how far it has left the header and landed (0 to 1). */
    const goal = { x: 0, y: 0, size: 0, flown: 0, landed: 0 };

    const findGoal = (t: number) => {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      const vw = window.innerWidth;

      // Free flight: it stitches the page together. Through each section it
      // rides down one of the empty margins beside the content (left, then
      // right, then left...), and where one section gives way to the next it
      // swoops across in an arc to the other margin, turning round to face
      // the content again. It only crosses the content in those quick swoops.
      const column = document.querySelector(".home-container")?.getBoundingClientRect().left ?? 0;
      // Sized to fit the margin: the folded dart is about its size across.
      let size = Math.max(small ? 36 : 48, Math.min(small ? 44 : 105, column * 0.72));
      const inset = Math.max(size * 0.62, column / 2);
      const side = (i: number) => (i % 2 === 0 ? inset : vw - inset);

      // The section under the middle of the window, how far down its margin
      // the rocket is (0 to 1), and how far through the swoop to the next
      // section (0 to 1). The swoop takes the last part of each section's
      // scroll: a fixed, short stretch, so tall sections do not drag it out.
      const mid = vh * 0.5;
      const swoopPx = vh * 0.4;
      let index = sections.length - 1;
      let down = 1;
      let swoop = 0;
      for (let i = 0; i < sections.length; i++) {
        const r = sections[i].getBoundingClientRect();
        if (r.bottom <= mid) continue;
        index = i;
        const ride = Math.max(1, r.height - swoopPx);
        down = clamp01((mid - r.top) / ride);
        swoop = i < sections.length - 1 ? clamp01((mid - r.top - ride) / swoopPx) : 0;
        break;
      }

      const TOP = 0.24;
      const BOTTOM = 0.68;
      let x: number;
      let y: number;
      if (swoop <= 0) {
        x = side(index);
        y = vh * (TOP + (BOTTOM - TOP) * down);
      } else {
        const c = smooth(swoop);
        x = side(index) + (side(index + 1) - side(index)) * c;
        // Up from the bottom of one margin to the top of the other, bowing
        // upward in the middle like a thrown dart.
        y = vh * (BOTTOM + (TOP - BOTTOM) * c) - vh * 0.12 * Math.sin(c * Math.PI);
      }
      // Nose toward the content: right on the left margin, left on the right.
      heading = x < vw / 2 ? 1 : -1;
      if (!reduceMotion) {
        x += Math.sin(t * 1.1) * 3;
        y += Math.sin(t * 1.6) * 6;
      }

      // Take-off: from the header logo's dart over the first part of the scroll.
      let flown = 1;
      const start = markOf(headerLogo());
      if (start) {
        flown = smooth(clamp01(scrollY / (vh * TAKE_OFF_BY)));
        x = start.x + (x - start.x) * flown;
        y = start.y + (y - start.y) * flown;
        size = start.size + (size - start.size) * flown;
      }

      // Landing: from well before the footer logo comes in, to the end of the
      // page, where it lies exactly on that logo's dart.
      let landed = 0;
      const end = markOf(footerLogo());
      if (end) {
        const from = end.y + scrollY - vh * 1.6;
        landed = max <= from ? (scrollY >= max - 1 ? 1 : 0) : smooth(clamp01((scrollY - from) / (max - from)));
        x += (end.x - x) * landed;
        y += (end.y - y) * landed;
        size += (end.size - size) * landed;
      }

      goal.x = x;
      goal.y = y;
      goal.size = size;
      goal.flown = flown;
      goal.landed = landed;
    };

    // ---------- Flight ----------

    const pos = { x: 0, y: 0, vx: 0, vy: 0 };
    const pose = { yaw: 0, pitch: 0, roll: 0, size: 0, thrust: 0 };
    const qYaw = new Quat();
    const qPitch = new Quat();
    const qRoll = new Quat();
    const Y = new Vec3(0, 1, 0);
    const Z = new Vec3(0, 0, 1);
    const noseAxis = new Vec3(NOSE_AXIS[0], NOSE_AXIS[1], 0);
    const nozzle = new Vec3();
    const back = new Vec3();
    let lastScroll = window.scrollY;
    let scrollSpeed = 0;
    let emitCarry = 0;
    let exHead = 0;
    let started = false;

    const place = () => {
      toWorld(pos.x, pos.y, rocket.position);
      // Flat on a logo it has no depth, so its outline lies exactly on the logo's.
      const scale = pose.size * unitsPerPx;
      rocket.scale.set(scale, scale, scale * Math.max(fold.value, 0.02));
      // Turn round to face its way, tip its nose with the climb or dive, and
      // roll about its length so the wings show from above.
      qYaw.fromAxisAngle(Y, pose.yaw);
      qPitch.fromAxisAngle(Z, pose.pitch);
      qRoll.fromAxisAngle(noseAxis, pose.roll);
      rocket.quaternion.copy(qYaw).multiply(qPitch).multiply(qRoll);
      rocket.updateMatrixWorld();
    };

    const emit = (dt: number) => {
      const f = fold.value;
      nozzle
        .set(
          NOZZLE_FLAT[0] + (NOZZLE_FOLDED[0] - NOZZLE_FLAT[0]) * f,
          NOZZLE_FLAT[1] + (NOZZLE_FOLDED[1] - NOZZLE_FLAT[1]) * f,
          0,
        )
        .applyMatrix4(rocket.worldMatrix);
      back.set(BACKWARD[0], BACKWARD[1], BACKWARD[2]).applyQuaternion(rocket.quaternion);
      const scale = pose.size * unitsPerPx;
      const on = pose.thrust;

      emitCarry += dt * on * (180 + pose.thrust * 360);
      while (emitCarry >= 1) {
        emitCarry -= 1;
        const i = exHead;
        exHead = (exHead + 1) % EXHAUST_SIZE;
        const jitter = scale * 0.03;
        exPos.set(
          [nozzle.x + (Math.random() - 0.5) * jitter, nozzle.y + (Math.random() - 0.5) * jitter, nozzle.z],
          i * 3,
        );
        const push = scale * (1.4 + pose.thrust * 2.4);
        exVel.set(
          [
            back.x * push + (Math.random() - 0.5) * scale * 0.35,
            back.y * push + (Math.random() - 0.5) * scale * 0.35,
            back.z * push + (Math.random() - 0.5) * scale * 0.2,
          ],
          i * 3,
        );
        exData[i * 2] = 1;
      }
      for (let i = 0; i < EXHAUST_SIZE; i++) {
        const life = exData[i * 2];
        if (life <= 0) continue;
        exData[i * 2] = Math.max(0, life - dt * 2.1);
        // Smoke slows as it spreads.
        const drag = 1 - dt * 1.5;
        for (let a = 0; a < 3; a++) {
          exVel[i * 3 + a] *= drag;
          exPos[i * 3 + a] += exVel[i * 3 + a] * dt;
        }
      }
      exGeometry.attributes.position.needsUpdate = true;
      exGeometry.attributes.data.needsUpdate = true;

      // The glow at the nozzle breathes with the thrust.
      glowPos.set([nozzle.x, nozzle.y, nozzle.z + 0.01]);
      glowData[0] = on * (0.7 + 0.1 * Math.sin(time.value * 30));
      glowGeometry.attributes.position.needsUpdate = true;
      glowGeometry.attributes.data.needsUpdate = true;

      const px = renderer.dpr * (pose.size / 150);
      exhaust.uniforms.uSize.value = 90 * px;
      glow.uniforms.uSize.value = 380 * px;
    };

    const step = (t: number, dt: number) => {
      findGoal(t);

      // How hard the page is being scrolled, smoothed (px per second).
      const scrolled = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      scrollSpeed += (Math.abs(scrolled) / Math.max(dt, 1e-3) - scrollSpeed) * Math.min(1, dt * 6);

      // On a logo it is held there exactly; in flight it eases after its goal,
      // smooth but never far behind. It starts where the scroll puts it,
      // never flying in from elsewhere.
      const free = goal.flown * (1 - goal.landed);
      if (!started || reduceMotion || free < 0.02) {
        pos.x = goal.x;
        pos.y = goal.y;
        pos.vx = 0;
        pos.vy = 0;
        started = true;
      } else {
        // Exponential easing: stable however long a frame takes. Its speed
        // (px per second) steers the rocket and its exhaust.
        const ease = 1 - Math.exp(-dt * (6 + (1 - free) * 30));
        const nx = pos.x + (goal.x - pos.x) * ease;
        const ny = pos.y + (goal.y - pos.y) * ease;
        const blend = Math.min(1, dt * 10);
        pos.vx += ((nx - pos.x) / Math.max(dt, 1e-3) - pos.vx) * blend;
        pos.vy += ((ny - pos.y) / Math.max(dt, 1e-3) - pos.vy) * blend;
        pos.x = nx;
        pos.y = ny;
      }

      pose.size = goal.size;
      fold.value = free;
      opacity.value = 1;

      // It faces the content from whichever margin it rides; while swooping
      // across it faces the way it flies, so it turns round in 3D on the way.
      let facing = heading;
      if (Math.abs(pos.vx) > 120) facing = pos.vx > 0 ? 1 : -1;
      const follow = reduceMotion ? 1 : Math.min(1, dt * 3);
      pose.yaw += ((facing > 0 ? 0 : Math.PI) * free - pose.yaw) * follow;
      const pitch = Math.max(-0.45, Math.min(0.45, -pos.vy * 0.0014)) * free;
      pose.pitch += (pitch - pose.pitch) * follow;
      // Rolled so the top of the wings faces the viewer whichever way it
      // flies, banking a little more when it moves fast.
      const bank = reduceMotion ? 0.8 : 0.8 + Math.sin(t * 0.8) * 0.12 + Math.min(Math.abs(pos.vx) * 0.0004, 0.3);
      pose.roll += (facing * bank * free - pose.roll) * follow;

      const thrust = reduceMotion ? 0 : Math.min(1, 0.2 + scrollSpeed / 1800 + Math.hypot(pos.vx, pos.vy) / 1200) * free;
      pose.thrust += (thrust - pose.thrust) * Math.min(1, dt * 5);

      place();
      emit(dt);
    };

    const render = () => renderer.render({ scene, camera });

    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      time.value = now / 1000;
      step(time.value, dt);
      render();
      // Only once the rocket is drawn is the footer logo's dart hidden.
      document.documentElement.dataset.rocket = "";
    };
    frame = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      delete document.documentElement.dataset.rocket;
    };
  }, [canvasRef]);
}
