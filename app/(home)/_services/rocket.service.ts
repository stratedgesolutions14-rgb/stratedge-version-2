/*
 * The home page rocket (see useRocketScene): its shape and its shaders.
 *
 * The rocket is the dart from the StratEdge logo. It has two shapes and morphs
 * between them (uFold, 0 to 1):
 * - flat (0): the logo's mark exactly, seen head on, so it can sit on the
 *   header logo and land on the footer logo as part of them;
 * - folded (1): a paper dart in 3D, with two wings on a centre crease and a
 *   keel under it, pointing the same way as the mark.
 * Its local frame matches the logo: x to the right, y up, z toward the viewer,
 * 1 unit = the mark's width.
 */

/** Where the dart sits in the logo images (logo.svg and white_logo.png share this size). */
const LOGO = { width: 2148, height: 588 };
const MARK = { left: 548, top: 20, width: 340, height: 220 };

/** The mark's centre and width, as fractions of the logo image. */
export const LOGO_MARK = {
  x: (MARK.left + MARK.width / 2) / LOGO.width,
  y: (MARK.top + MARK.height / 2) / LOGO.height,
  width: MARK.width / LOGO.width,
};

type P = [number, number, number];

/** Logo pixels (y down) to the rocket's local frame (y up, centred on the mark). */
const point = (px: number, py: number, z = 0): P => [
  (px - (MARK.left + MARK.width / 2)) / MARK.width,
  -(py - (MARK.top + MARK.height / 2)) / MARK.width,
  z,
];

// Flat: the mark's nose, wing tip, the notch where the wing meets the fin, and the fin's tip.
const NOSE = point(888, 20);
const TAIL = point(548, 240);
const NOTCH = point(790, 182);
const FIN = point(840, 240);
const behind = (p: P): P => [p[0], p[1], -0.002];

/** The mark's long axis (tail to nose): the way the rocket points. */
const AXIS_ANGLE = Math.atan2(NOSE[1] - TAIL[1], NOSE[0] - TAIL[0]);
const LENGTH = Math.hypot(NOSE[0] - TAIL[0], NOSE[1] - TAIL[1]);
export const NOSE_AXIS = [Math.cos(AXIS_ANGLE), Math.sin(AXIS_ANGLE), 0] as const;

/**
 * Folded: a paper dart drawn nose along +x, wings spread along z, then turned
 * to point the way the mark points. Units are fractions of the mark's length.
 */
const dart = (x: number, y: number, z: number): P => {
  const c = Math.cos(AXIS_ANGLE);
  const s = Math.sin(AXIS_ANGLE);
  const [px, py, pz] = [x * LENGTH, y * LENGTH, z * LENGTH];
  return [px * c - py * s, px * s + py * c, pz];
};
const D_NOSE = dart(0.5, 0, 0);
const D_SPINE = dart(-0.42, 0, 0);
const D_WING_NEAR = dart(-0.5, 0.05, 0.3);
const D_WING_FAR = dart(-0.5, 0.05, -0.3);
const D_KEEL_NEAR = dart(-0.36, -0.15, 0.012);
const D_KEEL_FAR = dart(-0.36, -0.15, -0.012);

/** Where the exhaust leaves (flat and folded) and which way it goes. */
export const NOZZLE_FLAT = point(700, 160);
export const NOZZLE_FOLDED = D_SPINE;
export const BACKWARD = [-NOSE_AXIS[0], -NOSE_AXIS[1], 0] as const;

const normalOf = (a: P, b: P, c: P): P => {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n: P = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const len = Math.hypot(...n) || 1;
  // Point every normal to the same side (up and toward the viewer), so the
  // flat and folded normals never cancel out while morphing.
  const sign = n[1] * 0.5 + n[2] < 0 ? -1 : 1;
  return [(n[0] / len) * sign, (n[1] / len) * sign, (n[2] / len) * sign];
};

/**
 * Both shapes, face by face (each face has its own vertices and normal, so
 * every fold catches the light on its own), plus a tone along the dart for
 * the logo's gradient and barycentric corners for the crease lines.
 */
export function getRocketGeometry() {
  // [flat triangle, folded triangle, how dark the face is]
  const faces: [P[], P[], number][] = [
    [[NOSE, TAIL, NOTCH], [D_NOSE, D_WING_NEAR, D_SPINE], 1],
    [[NOSE, behind(TAIL), behind(NOTCH)], [D_NOSE, D_WING_FAR, D_SPINE], 0.85],
    [[NOSE, FIN, NOTCH], [D_NOSE, D_KEEL_NEAR, D_SPINE], 0.92],
    [[NOSE, behind(FIN), behind(NOTCH)], [D_NOSE, D_KEEL_FAR, D_SPINE], 0.8],
  ];
  const count = faces.length * 3;
  const flat = new Float32Array(count * 3);
  const folded = new Float32Array(count * 3);
  const flatNormal = new Float32Array(count * 3);
  const foldedNormal = new Float32Array(count * 3);
  const tone = new Float32Array(count * 2);
  const bary = new Float32Array(count * 3);
  faces.forEach(([f, d, shade], i) => {
    const nd = normalOf(d[0], d[1], d[2]);
    for (let j = 0; j < 3; j++) {
      const k = i * 3 + j;
      flat.set(f[j], k * 3);
      folded.set(d[j], k * 3);
      flatNormal.set([0, 0, 1], k * 3);
      foldedNormal.set(nd, k * 3);
      // The gradient follows the flat mark, so it is the logo's on both shapes.
      tone.set([Math.min(1, Math.max(0, (f[j][0] + 0.5) / 0.75)), shade], k * 2);
      bary.set([j === 0 ? 1 : 0, j === 1 ? 1 : 0, j === 2 ? 1 : 0], k * 3);
    }
  });
  return { flat, folded, flatNormal, foldedNormal, tone, bary };
}

export const ROCKET_VERTEX = /* glsl */ `
  attribute vec3 position;
  attribute vec3 folded;
  attribute vec3 normal;
  attribute vec3 foldedNormal;
  attribute vec2 tone;
  attribute vec3 bary;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform mat3 normalMatrix;
  uniform float uFold;
  varying vec2 vTone;
  varying vec3 vBary;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vGrain;

  void main() {
    vec3 p = mix(position, folded, uFold);
    vTone = tone;
    vBary = bary;
    vGrain = position.xy;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normalize(mix(normal, foldedNormal, uFold)));
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const ROCKET_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uOpacity;
  uniform float uFold;
  varying vec2 vTone;
  varying vec3 vBary;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vGrain;

  float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    // The logo's gradient: indigo at the tail, through violet, to coral at the nose.
    vec3 INDIGO = vec3(0.2, 0.13, 0.7);
    vec3 VIOLET = vec3(0.56, 0.2, 0.58);
    vec3 CORAL = vec3(0.92, 0.28, 0.36);
    float g = vTone.x;
    vec3 base = mix(INDIGO, VIOLET, smoothstep(0.0, 0.5, g));
    base = mix(base, CORAL, smoothstep(0.35, 0.85, g));

    // Light on whichever side of the paper faces the viewer.
    vec3 n = normalize(vNormal);
    vec3 view = normalize(vView);
    if (dot(n, view) < 0.0) n = -n;
    vec3 light = normalize(vec3(-0.3, 0.7, 0.8));
    float diffuse = max(dot(n, light), 0.0);
    vec3 h = normalize(light + view);
    float spec = pow(max(dot(n, h), 0.0), 28.0);
    float facing = max(dot(n, view), 0.0);

    vec3 lit = base * (0.5 + 0.6 * diffuse) * vTone.y;
    lit += vec3(1.0, 0.9, 0.92) * spec * 0.4;
    lit += base * pow(1.0 - facing, 2.0) * 0.35;
    // Paper: a faint fibre grain, and darker creases along every fold.
    lit *= 0.97 + 0.05 * hash(floor(vGrain * 500.0));
    float edge = min(min(vBary.x, vBary.y), vBary.z);
    lit *= mix(0.72, 1.0, smoothstep(0.0, 0.035, edge));

    // Flat on a logo it shows the logo's colours exactly; lighting comes in as it folds.
    vec3 col = mix(base, lit, uFold);
    gl_FragColor = vec4(col * uOpacity, uOpacity);
  }
`;

/**
 * Points: the exhaust and the engine glow, premultiplied and soft-edged, so
 * they show on the light sections as well as the dark ones.
 */
export const EXHAUST_VERTEX = /* glsl */ `
  attribute vec3 position;
  attribute vec2 data; // x: life (1 new, 0 gone), y: random seed
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uSize;
  varying float vLife;
  varying float vSeed;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vLife = data.x;
    vSeed = data.y;
    // Born small and hot, it swells as it cools.
    gl_PointSize = uSize * (0.6 + 0.8 * data.y) * (1.6 - data.x) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const EXHAUST_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uOpacity;
  uniform float uTime;
  varying float vLife;
  varying float vSeed;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float glow = pow(1.0 - smoothstep(0.0, 0.5, d), 2.0);
    // White-gold at the nozzle, then orange, coral and fading violet smoke.
    vec3 col = mix(vec3(0.55, 0.25, 0.95), vec3(1.0, 0.35, 0.4), smoothstep(0.15, 0.55, vLife));
    col = mix(col, vec3(1.0, 0.62, 0.25), smoothstep(0.55, 0.8, vLife));
    col = mix(col, vec3(1.0, 0.95, 0.8), smoothstep(0.82, 1.0, vLife));
    float flicker = 0.8 + 0.2 * sin(uTime * 40.0 + vSeed * 60.0);
    float a = glow * vLife * flicker * uOpacity;
    gl_FragColor = vec4(col * a, a * 0.85);
  }
`;
