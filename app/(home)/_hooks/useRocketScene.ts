import { useEffect, type RefObject } from "react";
import type { Renderer, Vec3 } from "ogl";
import { whenIdle } from "@/lib/whenIdle";

type Ogl = typeof import("ogl");
type RocketService = typeof import("@/app/(home)/_services/rocket.service");

/*
 * The home page rocket: the logo's dart, on a fixed, full-window WebGL canvas.
 *
 * On arrival it sits still, flat, exactly on the dart of the header logo.
 * Scrolling alone moves it: as the page scrolls it folds into a 3D paper dart,
 * takes off and stitches its way down the page: through each section it rides
 * one of the empty margins beside the content, weaving across it as it goes
 * down, and between sections it crosses to the other margin along the empty
 * seam between them, turning round in 3D (all in reverse as you scroll up).
 * It never flies over the content. It eases after the scroll at a calm pace,
 * so at the end of the page you see it glide in and settle. Its engine idles
 * when you stop.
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

/**
 * Starts the rocket once the page is idle: WebGL (ogl) and the rocket's shapes
 * are only downloaded then, so they never slow the first paint.
 */
export function useRocketScene(canvasRef: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let stopped = false;
    let stop = () => {};
    const cancelIdle = whenIdle(() => {
      Promise.all([import("ogl"), import("@/app/(home)/_services/rocket.service")])
        .then(([ogl, service]) => {
          if (!stopped) stop = startRocket(canvas, ogl, service);
        })
        .catch(() => {}); // Offline or blocked: the page works the same without the rocket.
    });

    return () => {
      stopped = true;
      cancelIdle();
      stop();
    };
  }, [canvasRef]);
}

/** Runs the rocket on `canvas` until the returned function is called. */
function startRocket(canvas: HTMLCanvasElement, ogl: Ogl, service: RocketService): () => void {
  const { Camera, Geometry, Mesh, Program, Quat, Renderer, Transform, Vec3 } = ogl;
  const {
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
  } = service;

  /** Where the dart of a logo image is on screen, or null when it is not shown. */
  const markOf = (img: HTMLElement | null): Mark | null => {
    if (!img) return null;
    const r = img.getBoundingClientRect();
    if (r.width === 0) return null;
    return { x: r.left + r.width * LOGO_MARK.x, y: r.top + r.height * LOGO_MARK.y, size: r.width * LOGO_MARK.width };
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 700px)").matches;

  let renderer: Renderer;
  try {
    renderer = new Renderer({
      canvas,
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      // Above 1.5 the soft, moving dart looks the same and costs far more to draw.
      dpr: Math.min(window.devicePixelRatio, 1.5),
    });
  } catch {
    return () => {}; // No WebGL: the page works the same without the rocket.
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
  /** Where the content's text starts from the left edge of the window (px); -1 until measured. */
  let contentLeft = -1;
  const resize = () => {
    contentLeft = -1;
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.perspective({ aspect: window.innerWidth / window.innerHeight });
    unitsPerPx = (2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360)) / window.innerHeight;
  };
  resize();

  const toWorld = (px: number, py: number, out: Vec3) =>
    out.set((px - window.innerWidth / 2) * unitsPerPx, -(py - window.innerHeight / 2) * unitsPerPx, 0);

  // ---------- Where it should be, from the scroll ----------

  // Looked up once and kept (looked up again only if the element is replaced).
  const cached = (selector: string) => {
    let el: HTMLElement | null = null;
    return () => (el?.isConnected ? el : (el = document.querySelector<HTMLElement>(selector)));
  };
  const headerLogo = cached("header a[href='/'] img");
  const footerLogo = cached(".site-footer__word img");
  const footer = cached(".site-footer");
  const header = cached("header");
  const sections = Array.from(document.querySelectorAll<HTMLElement>(".home > section"));

  // The page's layout, measured in page coordinates once and again only when
  // something changes size (a resize, an image or font loading, an FAQ
  // opening). Each frame then only needs the scroll position, so it never
  // makes the browser lay the page out, which costs a lot on a phone while
  // other animations run.
  type Box = { top: number; left: number; width: number; height: number };
  type Layout = { max: number; sections: Box[]; footerTop: number; footerLogo: Box | null };
  let layout: Layout | null = null;
  const boxOf = (el: HTMLElement, scrollY: number): Box => {
    const r = el.getBoundingClientRect();
    return { top: r.top + scrollY, left: r.left, width: r.width, height: r.height };
  };
  const measure = (): Layout => {
    const scrollY = window.scrollY;
    const logo = footerLogo();
    const logoBox = logo ? boxOf(logo, scrollY) : null;
    const foot = footer();
    return (layout = {
      max: Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
      sections: sections.map((section) => boxOf(section, scrollY)),
      footerTop: foot ? foot.getBoundingClientRect().top + scrollY : Infinity,
      footerLogo: logoBox && logoBox.width > 0 ? logoBox : null,
    });
  };
  const sizeWatch = new ResizeObserver(() => {
    layout = null;
  });
  sizeWatch.observe(document.documentElement);
  sections.forEach((section) => sizeWatch.observe(section));
  const watchedFooter = footer();
  if (watchedFooter) sizeWatch.observe(watchedFooter);
  /** The dart of a logo measured in page coordinates, on screen now. */
  const markAt = (b: Box, scrollY: number): Mark => ({
    x: b.left + b.width * LOGO_MARK.x,
    y: b.top - scrollY + b.height * LOGO_MARK.y,
    size: b.width * LOGO_MARK.width,
  });
  /** Which way it should face: 1 right, -1 left. */
  let heading = 1;
  /** Crossing a seam between sections (it then faces the way it flies). */
  let swooping = false;
  /** Lifting off the header logo (it then faces the way it flies). */
  let takingOff = false;
  /** Which way it faces now: 1 right, -1 left. */
  let facing = 1;

  const containerLeft = () => {
    if (contentLeft < 0) {
      const box = document.querySelector<HTMLElement>(".home-container");
      contentLeft = box ? box.getBoundingClientRect().left + parseFloat(getComputedStyle(box).paddingLeft) : 0;
    }
    return contentLeft;
  };

  /** Target on screen (px) and size (px); how far it has left the header and landed (0 to 1). */
  const goal = { x: 0, y: 0, size: 0, flown: 0, landed: 0 };

  const findGoal = (t: number) => {
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const page = layout ?? measure();
    const max = page.max;
    const vw = window.innerWidth;

    // Free flight: it stitches the page together without ever covering the
    // content. Through each section it weaves down the empty margin beside
    // the content (left, then right, then left...); where one section gives
    // way to the next it crosses to the other margin along the empty seam
    // between them, turning round to face the content again.
    // The margin is the space left of the content's text (the container's
    // edge plus its padding). On a phone that is only the 1rem padding, so
    // the rocket shrinks and tucks into the edge, half off the screen, and
    // shows itself fully only on the seams.
    const margin = containerLeft();
    // Sized to fit the margin: the folded dart is about its size across.
    let size = small ? 30 : Math.max(44, Math.min(100, margin * 0.7));
    const outer = Math.min(size * 0.45, margin - size * 0.5 - 4);
    const inner = Math.max(outer, margin - size * 0.5 - 4);
    /** A point across a margin (0 its outer edge, 1 next to the content), left on even sections. */
    const lane = (i: number, w: number) => {
      const px = outer + (inner - outer) * w;
      return i % 2 === 0 ? px : vw - px;
    };

    // The section at the rocket's line (a little above the middle of the
    // window), how far down its margin the rocket is (0 to 1), and how far
    // across the seam to the next section (0 to 1). The crossing takes the
    // last part of each section's scroll, while the seam rises from near the
    // bottom of the window to the rocket's line.
    const mid = vh * 0.35;
    const swoopPx = vh * 0.5;
    let index = sections.length - 1;
    let down = 1;
    let swoop = 0;
    let ride = vh;
    let seam = mid;
    for (let i = 0; i < sections.length; i++) {
      const box = page.sections[i];
      const r = { top: box.top - scrollY, bottom: box.top - scrollY + box.height, height: box.height };
      if (r.bottom <= mid) continue;
      index = i;
      ride = Math.max(1, r.height - swoopPx);
      down = clamp01((mid - r.top) / ride);
      swoop = i < sections.length - 1 ? clamp01((mid - r.top - ride) / swoopPx) : 0;
      seam = r.bottom;
      break;
    }

    let x: number;
    let y: number;
    swooping = swoop > 0;
    if (!swooping) {
      // Down the margin it drifts from the rocket's line to where the seam
      // will be when the crossing starts, weaving across the margin and
      // bobbing gently: about one weave per 1.2 screens of scroll. Each
      // weave starts and ends at the margin's outer edge, so the crossings
      // join on without a jump.
      const weaves = Math.max(1, Math.round(ride / (vh * 1.2)));
      const phase = down * weaves * Math.PI * 2;
      x = lane(index, (1 - Math.cos(phase)) * 0.5);
      y = mid + swoopPx * down - vh * 0.06 * Math.sin(phase);
    } else {
      // Across, riding the seam between the two sections, where there is
      // only padding and no content.
      x = lane(index, 0) + (lane(index + 1, 0) - lane(index, 0)) * smooth(swoop);
      y = seam;
    }
    // Nose toward the content: right on the left margin, left on the right.
    heading = x < vw / 2 ? 1 : -1;
    if (!reduceMotion) {
      x += Math.sin(t * 1.1) * 3;
      y += Math.sin(t * 1.6) * 6;
    }

    // Take-off: from the header logo's dart over the first part of the scroll.
    // The header logo is read only while taking off; past that it plays no part.
    let flown = smooth(clamp01(scrollY / (vh * TAKE_OFF_BY)));
    takingOff = false;
    const start = flown < 1 ? markOf(headerLogo()) : null;
    if (!start) flown = 1;
    if (start) {
      // It jumps off the logo like someone leaping off a cliff: a small hop
      // up and to the right over "Edge", then a fall that gathers pace just
      // past the last "e", down below the header (a parabola). It moves
      // sideways fastest at the start, so it is past the word before it
      // drops and never touches the letters. Then it glides back under the
      // header into its margin. Scrolled back up, it all runs in reverse and
      // it drops onto the dart. The hop is small and stays inside the window.
      const u = flown;
      const goalX = x;
      const goalY = y;
      const logo = headerLogo()!.getBoundingClientRect();
      const headerBottom = header()?.getBoundingClientRect().bottom ?? logo.bottom;
      const drop = { x: logo.right + size * 0.6, y: Math.max(headerBottom + size * 0.9, start.y + size) };
      const JUMP = 0.55;
      if (u < JUMP) {
        const s = u / JUMP;
        const fall = drop.y - start.y;
        // A small hop, and never so high that it leaves the top of the window.
        const hop = Math.max(0, Math.min(size * 0.3, fall * 0.12, start.y - size * 0.6));
        // y = start + A·s + B·s², ending at the drop point, topping out `hop` above the dart.
        const A = -2 * hop - 2 * Math.sqrt(Math.max(0, hop * hop + hop * fall));
        const B = fall - A;
        x = start.x + (drop.x - start.x) * (1 - (1 - s) ** 3);
        y = start.y + A * s + B * s * s;
      } else {
        // From falling straight down it curves round into the margin.
        // Ease-out: it keeps the pace of its fall going into the turn.
        const s = 1 - (1 - (u - JUMP) / (1 - JUMP)) ** 2;
        const bend = { x: drop.x, y: Math.max(drop.y, goalY) };
        x = (1 - s) ** 2 * drop.x + 2 * (1 - s) * s * bend.x + s * s * goalX;
        y = (1 - s) ** 2 * drop.y + 2 * (1 - s) * s * bend.y + s * s * goalY;
      }
      takingOff = u > 0 && u < 1;
      size = start.size + (size - start.size) * flown;
    }

    // Landing: spread over the whole footer, from when its top reaches the
    // middle of the window to the end of the page, where it lies exactly on
    // the logo's dart. On a phone the footer is several screens tall, so the
    // rocket keeps flying the whole way down instead of snapping on at the end.
    let landed = 0;
    const end = page.footerLogo ? markAt(page.footerLogo, scrollY) : null;
    if (end) {
      const footerTop = page.footerTop;
      const from = Math.min(end.y + scrollY - vh * 1.6, footerTop - vh * 0.5);
      const p = max <= from ? (scrollY >= max - 1 ? 1 : 0) : clamp01((scrollY - from) / (max - from));
      // A gentle ease (not the steep smootherstep) so the approach reads as one steady glide.
      landed = p * p * (3 - 2 * p);
      // Until the logo scrolls up into view, aim at the bottom of the window
      // rather than below it, so the rocket waits in sight for the logo.
      // The cap fades out as it lands, so it still ends exactly on the dart.
      const endY = end.y + (Math.min(end.y, vh * 0.86) - end.y) * (1 - landed);
      // It comes down its margin first and only slides in over the footer
      // for the last part, so it does not sweep across the footer's links.
      const across = smooth(clamp01((landed - 0.35) / 0.65));
      x += (end.x - x) * across;
      y += (endY - y) * landed;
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
  /** How many exhaust puffs are still showing. */
  let exAlive = 0;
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
    exAlive = 0;
    for (let i = 0; i < EXHAUST_SIZE; i++) {
      const life = exData[i * 2];
      if (life <= 0) continue;
      exAlive++;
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

    // On the header logo it is held there exactly. Everywhere else it eases
    // after its goal at a calm pace, so a fast scroll or a flick to the end
    // of the page never throws it about: it catches up in a glide, and at
    // the end you watch it settle onto the footer logo.
    // Landing is cubed so it keeps flying folded through most of the footer
    // and only unfolds over the last stretch of the scroll.
    const free = goal.flown * (1 - goal.landed ** 3);
    if (!started || reduceMotion || goal.flown < 0.02) {
      pos.x = goal.x;
      pos.y = goal.y;
      pos.vx = 0;
      pos.vy = 0;
      pose.size = goal.size;
      started = true;
    } else {
      // Exponential easing: stable however long a frame takes. Its speed
      // (px per second) steers the rocket and its exhaust. A little firmer
      // as it lands, so it still comes to rest on the logo in about a second.
      // Lifting off it keeps close to its curve, so it cannot cut the corner
      // across the logo's letters.
      const ease = 1 - Math.exp(-dt * (takingOff ? 16 : 3 + goal.landed * 2.5));
      const nx = pos.x + (goal.x - pos.x) * ease;
      const ny = pos.y + (goal.y - pos.y) * ease;
      const blend = Math.min(1, dt * 8);
      pos.vx += ((nx - pos.x) / Math.max(dt, 1e-3) - pos.vx) * blend;
      pos.vy += ((ny - pos.y) / Math.max(dt, 1e-3) - pos.vy) * blend;
      pos.x = nx;
      pos.y = ny;
      pose.size += (goal.size - pose.size) * ease;
    }

    // It stays folded until it is really on the logo, then lies down flat.
    const away = clamp01(Math.hypot(goal.x - pos.x, goal.y - pos.y) / Math.max(pose.size, 1));
    const foldTo = Math.max(free, away * goal.flown);
    fold.value = reduceMotion ? foldTo : fold.value + (foldTo - fold.value) * Math.min(1, dt * 4);
    opacity.value = 1;

    // Down a margin it faces the content; crossing a seam it faces the way
    // it flies, so it turns round in 3D on the way over.
    const turning = swooping || takingOff;
    if (turning && Math.abs(pos.vx) > 80) facing = pos.vx > 0 ? 1 : -1;
    else if (!turning) facing = heading;
    const follow = reduceMotion ? 1 : Math.min(1, dt * 3);
    // Everything below fades out with the fold, so it lies flat on the logo.
    const f = fold.value;
    pose.yaw += ((facing > 0 ? 0 : Math.PI) * f - pose.yaw) * follow;
    const pitch = Math.max(-0.4, Math.min(0.4, -pos.vy * 0.0012)) * f;
    pose.pitch += (pitch - pose.pitch) * follow;
    // Rolled so the top of the wings faces the viewer whichever way it
    // flies, banking a little more when it moves fast.
    const lean = Math.min(Math.abs(pos.vx) * 0.0004, 0.3);
    const bank = reduceMotion ? 0.8 : 0.8 + Math.sin(t * 0.8) * 0.12 + lean;
    pose.roll += (facing * bank * f - pose.roll) * follow;

    const thrust = reduceMotion ? 0 : Math.min(1, 0.2 + scrollSpeed / 2400 + Math.hypot(pos.vx, pos.vy) / 1500) * f;
    pose.thrust += (thrust - pose.thrust) * Math.min(1, dt * 5);

    place();
    emit(dt);
  };

  const render = () => renderer.render({ scene, camera });

  // While it lies still on a logo with no exhaust (on arrival, and once
  // landed) nothing on the canvas changes, so it is not redrawn.
  let drawn = "";
  const pictureOf = () =>
    exAlive > 0 || pose.thrust > 0.001
      ? "moving"
      : [pos.x, pos.y, pose.size, fold.value, pose.yaw, pose.pitch, pose.roll].map((v) => v.toFixed(2)).join();

  let frame = 0;
  let last = performance.now();
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 1 / 20);
    last = now;
    time.value = now / 1000;
    step(time.value, dt);
    const picture = pictureOf();
    if (picture === "moving" || picture !== drawn) render();
    if (!drawn) {
      // Only once the rocket is drawn is the footer logo's dart hidden.
      document.documentElement.dataset.rocket = "";
    }
    drawn = picture;
  };
  frame = requestAnimationFrame(loop);
  const onResize = () => {
    resize();
    layout = null;
    drawn = "resized";
  };
  window.addEventListener("resize", onResize);

  return () => {
    cancelAnimationFrame(frame);
    sizeWatch.disconnect();
    window.removeEventListener("resize", onResize);
    delete document.documentElement.dataset.rocket;
  };
}
