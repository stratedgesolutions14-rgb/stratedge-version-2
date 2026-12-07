/*
 * Shaders for the home page butterfly (see useButterflyScene).
 *
 * The butterfly's local frame: +Z is forward (along the body), +Y is its back,
 * and the wings spread along ±X. Each wing is a flat grid whose outline, veins
 * and colours are drawn in the fragment shader, and whose flap and bend are done
 * in the vertex shader, so the CPU only updates a few uniforms per frame.
 */

/** Brand colours as linear-ish RGB, shared by the shaders. */
const GLSL_COLOURS = /* glsl */ `
  const vec3 RED = vec3(0.984, 0.027, 0.118);
  const vec3 PINK = vec3(0.910, 0.310, 0.471);
  const vec3 PURPLE = vec3(0.545, 0.247, 0.584);
  const vec3 NIGHT = vec3(0.090, 0.024, 0.122);
  const vec3 GOLD = vec3(1.0, 0.78, 0.45);
`;

export const WING_VERTEX = /* glsl */ `
  attribute vec3 position;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uFlap;
  uniform float uSide;
  uniform float uTime;
  varying vec2 vP;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    // The grid is 1 wide and 2 tall: x becomes the span (0 at the body), y the
    // distance along the body (front is positive).
    float span = position.x + 0.5;
    float fwd = position.y;
    vP = vec2(span, fwd);

    // The tip lifts further than the root, and the hind wing trails the fore wing.
    float angle = uFlap * (0.55 + 0.45 * span)
      + 0.05 * span * sin(uTime * 2.3 + fwd * 2.0)
      - 0.22 * uFlap * max(-fwd, 0.0);

    vec3 p = vec3(span * cos(angle) * uSide, span * sin(angle), fwd * 0.72);
    vec3 n = vec3(-sin(angle) * uSide, cos(angle), 0.0);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(mat3(modelViewMatrix) * n);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const WING_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uTime;
  varying vec2 vP;
  varying vec3 vNormal;
  varying vec3 vView;
  ${GLSL_COLOURS}

  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 q) {
    vec2 i = floor(q), u = fract(q);
    u = u * u * (3.0 - 2.0 * u);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), u.x), u.y);
  }

  void main() {
    vec2 p = vP;

    // The outline: a fore wing swept forward and out, and a rounder hind wing,
    // both with a gently scalloped edge.
    vec2 f = rot(0.62) * (p - vec2(0.47, 0.30));
    float fa = atan(f.y, f.x);
    float fore = length(f / vec2(0.58, 0.36)) + 0.018 * sin(fa * 11.0);
    vec2 h = p - vec2(0.33, -0.36);
    float ha = atan(h.y, h.x);
    float hind = length(h / vec2(0.36, 0.44)) + 0.025 * sin(ha * 9.0);
    float d = min(fore, hind);
    float a = d == fore ? fa : ha;

    float alpha = 1.0 - smoothstep(0.96, 1.0, d);
    if (alpha < 0.02) discard;

    float r = length(p * vec2(1.0, 0.8));
    float mottle = noise(p * 26.0) * 0.6 + noise(p * 70.0) * 0.4;
    bool isFore = d == fore;

    // Base colour: deep magenta at the body, bright pink through the middle,
    // glowing to coral toward the edge; scales mottle it a little.
    vec3 MAGENTA = vec3(0.42, 0.03, 0.3);
    vec3 HOT = vec3(0.98, 0.2, 0.5);
    vec3 CORAL = vec3(1.0, 0.42, 0.36);
    vec3 col = mix(MAGENTA, HOT, smoothstep(0.04, 0.4, r));
    col = mix(col, CORAL, smoothstep(0.45, 0.82, r) * 0.7);
    col *= 0.9 + 0.16 * mottle;

    // Fore wing: a dark tip with two white spots, like a painted lady.
    if (isFore) {
      float tip = smoothstep(0.42, 0.62, f.x / 0.58 + f.y * 0.35);
      col = mix(col, NIGHT * 0.75, tip * 0.95);
      float s1 = 1.0 - smoothstep(0.035, 0.05, length(p - vec2(0.86, 0.55)));
      float s2 = 1.0 - smoothstep(0.028, 0.042, length(p - vec2(0.76, 0.66)));
      col = mix(col, vec3(1.0, 0.97, 0.98), (s1 + s2) * tip);
    } else {
      // Hind wing: an eyespot, dark ring, gold ring, violet-blue centre, glint.
      float e = length((p - vec2(0.42, -0.48)) / vec2(1.0, 0.85));
      col = mix(col, NIGHT * 0.7, 1.0 - smoothstep(0.1, 0.115, e));
      col = mix(col, GOLD, 1.0 - smoothstep(0.075, 0.088, e));
      col = mix(col, vec3(0.42, 0.3, 1.0), 1.0 - smoothstep(0.045, 0.058, e));
      col = mix(col, vec3(1.0), 1.0 - smoothstep(0.012, 0.022, length(p - vec2(0.405, -0.465))));
    }

    // Fine veins fanning out from the body, and the cross vein that closes the cells.
    float t = atan(p.y, p.x + 0.04);
    float veins = 1.0 - smoothstep(0.0, 0.03, abs(sin(t * 7.0)));
    veins *= smoothstep(0.1, 0.3, r) * (1.0 - smoothstep(0.76, 0.84, d));
    float cell = 1.0 - smoothstep(0.0, 0.01, abs(d - 0.62));
    col = mix(col, NIGHT, clamp(veins * 0.35 + cell * 0.35, 0.0, 0.5));

    // A thin dark scalloped border with tiny cream dots.
    float border = smoothstep(0.86, 0.9, d);
    vec2 spot = vec2(fract(a * 3.2) - 0.5, (d - 0.94) * 10.0);
    float spots = 1.0 - smoothstep(0.06, 0.12, length(spot));
    col = mix(col, NIGHT * 0.7, border * 0.95);
    col = mix(col, vec3(1.0, 0.92, 0.85), border * spots * 0.75);

    // Soft dark hair at the wing base.
    col *= 0.68 + 0.32 * smoothstep(0.0, 0.16, r);

    // Morpho-like sheen: violet-blue scales that light up as the wing turns.
    float facing = abs(dot(normalize(vNormal), vView));
    float fres = pow(1.0 - facing, 2.0);
    vec3 sheen = mix(vec3(0.45, 0.35, 1.0), vec3(1.0, 0.55, 0.85), 0.5 + 0.5 * sin(uTime * 0.8 + r * 6.0));
    float sheenZone = smoothstep(0.12, 0.35, r) * (1.0 - smoothstep(0.6, 0.8, d));
    col += sheen * (fres * 0.5 + 0.08) * sheenZone * (1.0 - border);

    // Glitter: now and then a single scale catches the light.
    float g = hash(floor(p * 60.0));
    float twinkle = step(0.994, g) * pow(max(sin(uTime * 2.5 + g * 90.0), 0.0), 8.0);
    col += vec3(1.0, 0.92, 0.96) * twinkle * 0.9 * (1.0 - border);

    // Magic: a soft glow just inside the border, as if lit from within.
    float rim = smoothstep(0.66, 0.84, d) * (1.0 - border);
    col += vec3(1.0, 0.5, 0.7) * rim * 0.22;

    // Soft light from above and the front, so the wing reads as a surface.
    col *= 0.6 + 0.5 * facing;

    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

export const BODY_VERTEX = /* glsl */ `
  attribute vec3 position;
  attribute vec3 normal;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelViewMatrix) * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const BODY_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vView;
  ${GLSL_COLOURS}

  void main() {
    float facing = max(dot(normalize(vNormal), vView), 0.0);
    vec3 col = NIGHT * 1.6 + PURPLE * pow(1.0 - facing, 2.0) * 0.9;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Points: the glowing trail behind the butterfly and the pollen drifting in the
 * hero. Colours are premultiplied with zero alpha, so they add light to the
 * page beneath instead of covering it.
 */
export const POINTS_VERTEX = /* glsl */ `
  attribute vec3 position;
  attribute vec2 data; // x: life (1 new, 0 gone), y: random seed
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uSize;
  uniform float uTime;
  uniform float uDrift;
  varying float vLife;
  varying float vSeed;

  void main() {
    vec3 p = position;
    // Pollen sways on its own; trail points are already moved on the CPU.
    p.x += sin(uTime * 0.3 + data.y * 40.0) * 0.35 * uDrift;
    p.y += cos(uTime * 0.23 + data.y * 23.0) * 0.25 * uDrift;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vLife = data.x;
    vSeed = data.y;
    gl_PointSize = uSize * (0.5 + data.y) * (0.4 + 0.6 * data.x) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const POINTS_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uOpacity;
  uniform float uTime;
  varying float vLife;
  varying float vSeed;
  ${GLSL_COLOURS}

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float glow = pow(1.0 - smoothstep(0.0, 0.5, d), 2.2);
    vec3 col = vSeed < 0.33 ? GOLD : vSeed < 0.7 ? PINK : vec3(0.78, 0.5, 1.0);
    float twinkle = 0.7 + 0.3 * sin(uTime * 3.0 + vSeed * 60.0);
    float a = glow * vLife * twinkle * uOpacity;
    gl_FragColor = vec4(col * a, 0.0);
  }
`;
