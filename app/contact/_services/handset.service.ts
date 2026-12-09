/*
 * The 3D telephone handset on the contact page (see useHandsetModel): its
 * shape, and the shaders for its glossy plastic in the StratEdge gradient.
 *
 * Model units: the handset hangs from its cord at (0, HANDSET_TOP), the
 * mouthpiece end up and the earpiece end down. Its face (the side held to
 * the head, with the grilles) points along +x.
 */

/** The model's extent, as the orthographic camera frames it. */
export const HANDSET_TOP = 1.86;
export const HANDSET_BOTTOM = -1.66;
export const HANDSET_HALF_WIDTH = 1.0;

/** Where the handle meets each cup (y), and where the cord's boot starts. */
export const CUP_Y = 1.0;
export const BOOT_BASE = 1.02;

/**
 * A cup's profile, turned about its axis (z): it flares out of the handle,
 * rounds over a full rim and ends in a flat face. Radius, then depth from
 * where it meets the handle. Points from FACE_START on are the face.
 */
const CUP_PROFILE: [number, number][] = [
  [0, -0.04], [0.16, -0.03], [0.22, 0.02], [0.27, 0.08], [0.33, 0.14], [0.4, 0.19], [0.45, 0.24],
  [0.48, 0.3], [0.495, 0.36], [0.495, 0.42], [0.485, 0.47], [0.46, 0.505], [0.42, 0.525],
  [0.37, 0.532], [0.25, 0.534], [0.12, 0.535], [0, 0.535],
];
const FACE_START = 13;

/** A cup as a lathe: positions, normals and a 0/1 "face" flag per vertex. */
export function buildCup(segments = 72) {
  const rows = CUP_PROFILE.length;
  const position: number[] = [];
  const normal: number[] = [];
  const face: number[] = [];
  const index: number[] = [];
  for (let i = 0; i < rows; i += 1) {
    const prev = CUP_PROFILE[Math.max(i - 1, 0)];
    const next = CUP_PROFILE[Math.min(i + 1, rows - 1)];
    const dr = next[0] - prev[0];
    const dz = next[1] - prev[1];
    const len = Math.hypot(dr, dz) || 1;
    const nr = dz / len;
    const nz = -dr / len;
    const [r, z] = CUP_PROFILE[i];
    for (let j = 0; j <= segments; j += 1) {
      const a = (j / segments) * Math.PI * 2;
      position.push(r * Math.cos(a), r * Math.sin(a), z);
      normal.push(nr * Math.cos(a), nr * Math.sin(a), nz);
      face.push(i >= FACE_START ? 1 : 0);
    }
  }
  for (let i = 0; i < rows - 1; i += 1) {
    for (let j = 0; j < segments; j += 1) {
      const a = i * (segments + 1) + j;
      const b = a + segments + 1;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return {
    position: new Float32Array(position),
    normal: new Float32Array(normal),
    face: new Float32Array(face),
    index: new Uint16Array(index),
  };
}

export const HANDSET_VERTEX = /* glsl */ `
  attribute vec3 position;
  attribute vec3 normal;
  #ifdef CUP
  attribute float face;
  varying float vFace;
  #endif
  uniform mat4 modelMatrix;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform mat3 normalMatrix;
  varying vec3 vNormal;
  varying vec3 vLocal;
  varying float vHeight;

  void main() {
    #ifdef CUP
    vFace = face;
    #endif
    vLocal = position;
    // Height in the scene: the handset hangs upright, so this runs from its
    // earpiece (bottom) to its mouthpiece and cord (top).
    vHeight = (modelMatrix * vec4(position, 1.0)).y;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const HANDSET_FRAGMENT = /* glsl */ `
  precision highp float;
  const float HEIGHT_TOP = ${HANDSET_TOP.toFixed(2)};
  const float HEIGHT_BOTTOM = ${HANDSET_BOTTOM.toFixed(2)};
  varying vec3 vNormal;
  varying vec3 vLocal;
  varying float vHeight;
  #ifdef CUP
  varying float vFace;
  #endif

  // StratEdge brand colours: red #c2001b, pink #e84f78, purple #8b3f95.
  const vec3 RED = vec3(0.76, 0.0, 0.106);
  const vec3 PINK = vec3(0.91, 0.31, 0.47);
  const vec3 PURPLE = vec3(0.545, 0.247, 0.584);

  void main() {
    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    vec3 v = vec3(0.0, 0.0, 1.0);
    // The brand gradient along the handset: red at the mouthpiece and cord,
    // through pink, to purple at the earpiece.
    float g = clamp((vHeight - HEIGHT_BOTTOM) / (HEIGHT_TOP - HEIGHT_BOTTOM), 0.0, 1.0);
    vec3 base = mix(PURPLE, PINK, smoothstep(0.0, 0.55, g));
    base = mix(base, RED, smoothstep(0.5, 1.0, g));
    float holes = 0.0;

    #ifdef CUP
    if (vFace > 0.5) {
      vec2 p = vLocal.xy;
      float r = length(p);
      // The cap's seam, then a round grille of holes on a hex grid.
      float seam = 1.0 - smoothstep(0.0, 0.012, abs(r - 0.37));
      base *= 1.0 - 0.5 * seam;
      if (r < 0.29) {
        vec2 g = p / 0.062;
        g.x += mod(floor(g.y + 0.5), 2.0) * 0.5;
        vec2 f = fract(g + 0.5) - 0.5;
        holes = 1.0 - smoothstep(0.17, 0.26, length(f));
      }
    }
    #endif

    // Lights: a soft key from the upper left, a faint pink fill from the
    // right, and the room from above.
    vec3 key = normalize(vec3(-0.5, 0.7, 0.65));
    vec3 fill = normalize(vec3(0.85, -0.15, 0.4));
    float hemi = 0.5 + 0.5 * n.y;
    vec3 col = base * (0.06 + 0.14 * hemi + 1.05 * pow(max(dot(n, key), 0.0), 1.3))
      + base * vec3(1.0, 0.6, 0.85) * 0.3 * max(dot(n, fill), 0.0);

    // Glossy plastic: a crisp highlight, a soft sheen, and a softbox
    // reflected along the top of each curve.
    vec3 h = normalize(key + v);
    float nh = max(dot(n, h), 0.0);
    col += vec3(1.0, 0.94, 1.0) * (pow(nh, 80.0) * 0.9 + pow(nh, 12.0) * 0.1);
    vec3 r = reflect(-v, n);
    float box = smoothstep(0.5, 0.75, r.y) * (1.0 - smoothstep(0.3, 0.75, abs(r.x + 0.25)));
    float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
    col += vec3(0.9, 0.85, 1.0) * box * (0.08 + 0.3 * fres);
    col += vec3(0.55, 0.35, 0.85) * fres * 0.2;

    col = mix(col, vec3(0.04, 0.015, 0.07), holes * 0.92);
    col = col / (1.0 + col * 0.25) * 1.12;
    gl_FragColor = vec4(col, 1.0);
  }
`;
