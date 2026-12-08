import type { HomeServiceIcon } from "@/app/(home)/_types/home.types";

/*
 * Shaders for the hero's "From Imagination to Implementation" panel (see
 * useHeroBuild): one floating slab that draws a service, first as a dashed
 * blueprint sketch, then, as a beam of light sweeps over it, as the finished
 * product in the brand colours.
 *
 * Each service has its own drawing, picked by uScene in this order:
 * web, seo, app, billing, erp, social, ads, video.
 */

export const BUILD_SCENES: ReadonlyArray<HomeServiceIcon> = ["web", "seo", "app", "billing", "erp", "social", "ads", "video"];

/** The slab, in world units: wide like a screen, thin like a pane of glass. */
export const BUILD_SLAB = { width: 2.3, height: 0.08, depth: 1.6 };

export const BUILD_VERTEX = /* glsl */ `
  attribute vec3 position;
  attribute vec3 normal;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform mat3 normalMatrix;
  varying vec3 vObjNormal;
  varying vec3 vObjPos;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vObjNormal = normal;
    vObjPos = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const BUILD_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uScene;
  uniform float uTime;
  uniform float uSketch; // 0..1: how much of the blueprint has been drawn, left to right
  uniform float uBuild;  // 0..1: how far the beam has swept, top to bottom
  uniform float uFade;   // 1 shows the drawing, 0 leaves an empty sheet
  uniform vec2 uSize;    // the slab's width and depth
  varying vec3 vObjNormal;
  varying vec3 vObjPos;
  varying vec3 vNormal;
  varying vec3 vView;

  const float AA = 0.005;
  float A;  // width over height of the face
  float CX; // the face's middle, across

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float rbox(vec2 q, vec2 c, vec2 h, float r) {
    vec2 d = abs(q - c) - h + r;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
  }
  float circle(vec2 q, vec2 c, float r) { return length(q - c) - r; }
  // A play triangle pointing right, of size s.
  float tri(vec2 q, vec2 c, float s) {
    vec2 p = q - c;
    return max(-p.x - s * 0.5, p.x * 0.5 + abs(p.y) * 0.866 - s * 0.35);
  }
  float fill(float d) { return 1.0 - smoothstep(0.0, AA, d); }
  float edge(float d) { return 1.0 - smoothstep(0.0035, 0.0035 + AA, abs(d)); }

  // Each drawing gives three amounts: outline, soft fill, and accent fill.
  vec3 web(vec2 q) {
    vec3 a = vec3(0.0);
    a.x += edge(rbox(q, vec2(CX, 0.5), vec2(0.62, 0.42), 0.04));
    a.y += fill(rbox(q, vec2(CX, 0.86), vec2(0.62, 0.05), 0.02)) * 0.5;
    for (int i = 0; i < 3; i++) a.z += fill(circle(q, vec2(CX - 0.55 + float(i) * 0.05, 0.86), 0.013));
    a.z += fill(rbox(q, vec2(CX, 0.66), vec2(0.5, 0.1), 0.03));
    a.y += fill(rbox(q, vec2(CX - 0.2, 0.68), vec2(0.22, 0.02), 0.01)) * 0.6;
    for (int i = 0; i < 3; i++) {
      float x = CX - 0.38 + float(i) * 0.38;
      a.x += edge(rbox(q, vec2(x, 0.3), vec2(0.16, 0.13), 0.025));
      a.y += fill(rbox(q, vec2(x, 0.36), vec2(0.12, 0.04), 0.012));
      a.y += fill(rbox(q, vec2(x - 0.03, 0.24), vec2(0.09, 0.012), 0.006)) * 0.7;
    }
    return a;
  }

  vec3 seo(vec2 q) {
    vec3 a = vec3(0.0);
    a.x += edge(rbox(q, vec2(CX - 0.12, 0.82), vec2(0.46, 0.065), 0.065));
    a.x += edge(circle(q, vec2(CX + 0.24, 0.825), 0.025));
    a.x += edge(rbox(q, vec2(CX + 0.275, 0.79), vec2(0.016, 0.004), 0.004));
    for (int i = 0; i < 3; i++) {
      float y = 0.6 - float(i) * 0.17;
      float top = i == 0 ? 1.0 : 0.0;
      a.y += fill(rbox(q, vec2(CX - 0.3, y + 0.03), vec2(0.27, 0.018), 0.009)) * (1.0 - top);
      a.z += fill(rbox(q, vec2(CX - 0.3, y + 0.03), vec2(0.27, 0.018), 0.009)) * top;
      a.y += fill(rbox(q, vec2(CX - 0.33, y - 0.03), vec2(0.24, 0.011), 0.006)) * 0.6;
    }
    // Rankings climbing.
    for (int i = 0; i < 4; i++) {
      float h = 0.08 + float(i) * 0.08;
      vec2 c = vec2(CX + 0.26 + float(i) * 0.1, 0.18 + h);
      float bar = rbox(q, c, vec2(0.035, h), 0.01);
      a.x += edge(bar);
      if (i == 3) a.z += fill(bar); else a.y += fill(bar) * 0.5;
    }
    return a;
  }

  vec3 app(vec2 q) {
    vec3 a = vec3(0.0);
    a.x += edge(rbox(q, vec2(CX, 0.5), vec2(0.17, 0.42), 0.05));
    a.y += fill(rbox(q, vec2(CX, 0.885), vec2(0.05, 0.012), 0.012));
    a.z += fill(rbox(q, vec2(CX, 0.74), vec2(0.125, 0.07), 0.02));
    for (int i = 0; i < 4; i++) {
      vec2 c = vec2(CX + (mod(float(i), 2.0) - 0.5) * 0.13, 0.52 - floor(float(i) / 2.0) * 0.17);
      a.y += fill(rbox(q, c, vec2(0.055, 0.07), 0.02));
    }
    a.y += fill(rbox(q, vec2(CX, 0.15), vec2(0.06, 0.012), 0.012));
    // Cards floating out of the screen.
    a.x += edge(rbox(q, vec2(CX - 0.43, 0.64), vec2(0.15, 0.08), 0.025));
    a.z += fill(circle(q, vec2(CX - 0.52, 0.64), 0.035));
    a.y += fill(rbox(q, vec2(CX - 0.38, 0.65), vec2(0.07, 0.014), 0.007));
    a.x += edge(rbox(q, vec2(CX + 0.43, 0.34), vec2(0.15, 0.08), 0.025));
    a.y += fill(rbox(q, vec2(CX + 0.43, 0.36), vec2(0.1, 0.014), 0.007));
    a.z += fill(rbox(q, vec2(CX + 0.4, 0.31), vec2(0.07, 0.012), 0.006));
    return a;
  }

  vec3 billing(vec2 q) {
    vec3 a = vec3(0.0);
    a.x += edge(rbox(q, vec2(CX - 0.08, 0.5), vec2(0.36, 0.43), 0.03));
    a.z += fill(rbox(q, vec2(CX - 0.22, 0.84), vec2(0.18, 0.03), 0.01));
    a.y += fill(rbox(q, vec2(CX + 0.14, 0.84), vec2(0.08, 0.016), 0.008)) * 0.6;
    for (int i = 0; i < 4; i++) {
      float y = 0.68 - float(i) * 0.1;
      a.y += fill(rbox(q, vec2(CX - 0.22, y), vec2(0.17, 0.014), 0.007)) * 0.7;
      a.y += fill(rbox(q, vec2(CX + 0.17, y), vec2(0.07, 0.014), 0.007));
    }
    a.x += edge(rbox(q, vec2(CX - 0.08, 0.28), vec2(0.32, 0.0), 0.0));
    a.z += fill(rbox(q, vec2(CX + 0.12, 0.18), vec2(0.13, 0.04), 0.015));
    // The "paid" stamp.
    a.x += edge(circle(q, vec2(CX + 0.42, 0.66), 0.12));
    a.x += edge(circle(q, vec2(CX + 0.42, 0.66), 0.09));
    a.z += fill(rbox(q, vec2(CX + 0.42, 0.66), vec2(0.06, 0.016), 0.008));
    return a;
  }

  vec3 erp(vec2 q) {
    vec3 a = vec3(0.0);
    a.y += fill(rbox(q, vec2(0.16, 0.5), vec2(0.09, 0.42), 0.03)) * 0.6;
    for (int i = 0; i < 5; i++) {
      float y = 0.8 - float(i) * 0.14;
      if (i == 1) a.z += fill(circle(q, vec2(0.16, y), 0.03)); else a.x += edge(circle(q, vec2(0.16, y), 0.03));
    }
    for (int i = 0; i < 3; i++) {
      vec2 c = vec2(0.45 + float(i) * 0.36, 0.78);
      a.x += edge(rbox(q, c, vec2(0.15, 0.09), 0.02));
      a.y += fill(rbox(q, c + vec2(-0.04, 0.03), vec2(0.08, 0.014), 0.007));
      a.z += fill(rbox(q, c + vec2(-0.02, -0.03), vec2(0.1, 0.014), 0.007)) * (i == 0 ? 1.0 : 0.0);
      a.y += fill(rbox(q, c + vec2(-0.02, -0.03), vec2(0.1, 0.014), 0.007)) * (i == 0 ? 0.0 : 0.6);
    }
    a.x += edge(rbox(q, vec2(0.81, 0.37), vec2(0.51, 0.26), 0.02));
    for (int i = 0; i < 8; i++) {
      float h = 0.05 + hash(vec2(float(i), 4.0)) * 0.15;
      float bar = rbox(q, vec2(0.43 + float(i) * 0.11, 0.15 + h), vec2(0.03, h), 0.008);
      if (i == 5) a.z += fill(bar); else a.y += fill(bar) * 0.6;
    }
    return a;
  }

  vec3 social(vec2 q) {
    vec3 a = vec3(0.0);
    a.x += edge(rbox(q, vec2(CX - 0.06, 0.5), vec2(0.32, 0.43), 0.035));
    a.y += fill(circle(q, vec2(CX - 0.3, 0.84), 0.04));
    a.y += fill(rbox(q, vec2(CX - 0.12, 0.85), vec2(0.11, 0.014), 0.007));
    a.z += fill(rbox(q, vec2(CX - 0.06, 0.56), vec2(0.28, 0.2), 0.02));
    for (int i = 0; i < 3; i++) a.x += edge(circle(q, vec2(CX - 0.3 + float(i) * 0.1, 0.26), 0.026));
    a.y += fill(rbox(q, vec2(CX - 0.1, 0.16), vec2(0.22, 0.012), 0.006)) * 0.6;
    // Reactions flying in.
    a.z += fill(circle(q, vec2(CX + 0.44, 0.74), 0.075));
    a.x += edge(circle(q, vec2(CX + 0.5, 0.5), 0.055));
    a.y += fill(circle(q, vec2(CX + 0.4, 0.3), 0.045));
    return a;
  }

  vec3 ads(vec2 q) {
    vec3 a = vec3(0.0);
    a.x += edge(rbox(q, vec2(CX - 0.16, 0.52), vec2(0.42, 0.32), 0.03));
    a.z += fill(rbox(q, vec2(CX - 0.5, 0.78), vec2(0.05, 0.026), 0.01));
    a.y += fill(rbox(q, vec2(CX - 0.22, 0.64), vec2(0.28, 0.024), 0.012));
    a.y += fill(rbox(q, vec2(CX - 0.26, 0.55), vec2(0.24, 0.013), 0.006)) * 0.6;
    a.y += fill(rbox(q, vec2(CX - 0.3, 0.49), vec2(0.2, 0.013), 0.006)) * 0.6;
    a.z += fill(rbox(q, vec2(CX - 0.3, 0.32), vec2(0.13, 0.045), 0.045));
    // On target.
    vec2 t = vec2(CX + 0.42, 0.34);
    a.x += edge(circle(q, t, 0.16)) + edge(circle(q, t, 0.105));
    a.z += fill(circle(q, t, 0.05));
    return a;
  }

  vec3 video(vec2 q) {
    vec3 a = vec3(0.0);
    a.x += edge(rbox(q, vec2(CX, 0.62), vec2(0.56, 0.3), 0.03));
    a.y += fill(rbox(q, vec2(CX, 0.62), vec2(0.56, 0.3), 0.03)) * 0.25;
    a.z += fill(tri(q, vec2(CX + 0.01, 0.62), 0.16));
    for (int i = 0; i < 2; i++) {
      float y = 0.2 - float(i) * 0.09;
      for (int j = 0; j < 4; j++) {
        float w = 0.08 + hash(vec2(float(i), float(j))) * 0.07;
        float x = 0.25 + float(j) * 0.28 + float(i) * 0.06;
        float clip = rbox(q, vec2(x, y), vec2(w, 0.03), 0.01);
        if (i == 0 && j == 1) a.z += fill(clip); else a.y += fill(clip) * 0.7;
      }
    }
    // The playhead runs along the timeline.
    float head = 0.15 + fract(uTime * 0.12) * 1.15;
    a.z += fill(rbox(q, vec2(head, 0.16), vec2(0.004, 0.1), 0.0));
    return a;
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    float facing = max(dot(n, v), 0.0);
    float fres = pow(1.0 - facing, 3.0);
    A = uSize.x / uSize.y;
    CX = A * 0.5;

    vec3 RED = vec3(0.89, 0.07, 0.23);
    vec3 MAGENTA = vec3(0.78, 0.16, 0.5);
    vec3 VIOLET = vec3(0.4, 0.22, 0.66);

    // The panel is lit from above; its edges glow in the brand colours.
    vec3 key = normalize(vec3(-0.3, 1.0, 0.4));
    float light = 0.88 + 0.12 * max(dot(n, key), 0.0);

    if (vObjNormal.y < 0.5) {
      float g = clamp(vObjPos.x / uSize.x + 0.5, 0.0, 1.0);
      vec3 rim = mix(mix(RED, MAGENTA, smoothstep(0.0, 0.5, g)), VIOLET, smoothstep(0.5, 1.0, g));
      vec3 col = vObjNormal.y < -0.5 ? vec3(0.9, 0.88, 0.95) : mix(rim, vec3(1.0), 0.15);
      gl_FragColor = vec4(col * light + fres * 0.2, 1.0);
      return;
    }

    // Face coordinates: x across 0..A, y 0 at the near edge to 1 at the far edge.
    vec2 p = vec2(vObjPos.x / uSize.x + 0.5, 0.5 - vObjPos.z / uSize.y);
    vec2 q = vec2(p.x * A, p.y);

    vec3 art;
    if (uScene < 0.5) art = web(q);
    else if (uScene < 1.5) art = seo(q);
    else if (uScene < 2.5) art = app(q);
    else if (uScene < 3.5) art = billing(q);
    else if (uScene < 4.5) art = erp(q);
    else if (uScene < 5.5) art = social(q);
    else if (uScene < 6.5) art = ads(q);
    else art = video(q);
    art = clamp(art, 0.0, 1.0) * uFade;

    // The beam's line across the face; above it the work is built.
    float beam = 1.0 - uBuild * 1.04;
    float built = smoothstep(beam - 0.004, beam + 0.004, p.y);
    float glow = exp(-abs(p.y - beam) * 55.0) * step(0.001, uBuild) * step(uBuild, 0.999);

    // Imagination: a blueprint sheet, dashed outlines drawn in left to right.
    vec3 INK = vec3(0.3, 0.3, 0.72);
    float grid = max(edge(fract(q.x * 10.0 + 0.5) - 0.5), edge(fract(q.y * 10.0 + 0.5) - 0.5)) * 0.12;
    float dash = step(0.4, fract((q.x + q.y) * 34.0));
    float drawn = smoothstep(uSketch * 1.1 - 0.06, uSketch * 1.1, p.x);
    float hatch = step(0.55, fract((q.x - q.y) * 70.0));
    vec3 sketch = vec3(0.95, 0.95, 1.0);
    sketch = mix(sketch, INK, grid);
    float sketchInk = (art.x * dash + (art.y + art.z) * hatch * 0.35) * (1.0 - drawn);
    sketch = mix(sketch, INK, clamp(sketchInk, 0.0, 1.0) * 0.85);

    // Implementation: a white screen in the brand colours.
    float g = clamp(q.x / A, 0.0, 1.0);
    vec3 brand = mix(mix(RED, MAGENTA, smoothstep(0.0, 0.55, g)), VIOLET, smoothstep(0.55, 1.0, g));
    vec3 real = vec3(1.0);
    real = mix(real, mix(brand, vec3(1.0), 0.78), clamp(art.y, 0.0, 1.0));
    real = mix(real, brand, clamp(art.z, 0.0, 1.0));
    // A sheen slides over what has just been built.
    real += vec3(1.0) * art.z * 0.18 * smoothstep(0.9, 1.0, sin(q.x * 3.0 - q.y * 2.0 - uTime * 1.5));
    real = mix(real, brand * 0.85, clamp(art.x, 0.0, 1.0));

    vec3 col = mix(sketch, real, built) * light;
    col += mix(vec3(1.0, 0.55, 0.75), vec3(1.0), 0.5) * glow * 0.9;
    // Sparks where the beam is working.
    float spark = step(0.985, hash(floor(q * 90.0) + floor(uTime * 12.0))) * exp(-abs(p.y - beam) * 25.0);
    col += vec3(1.0, 0.8, 0.9) * spark * step(0.001, uBuild) * step(uBuild, 0.999);
    col += vec3(1.0) * fres * 0.18;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** The beam's bar of light, drawn just above the face where it is sweeping. */
export const BEAM_VERTEX = /* glsl */ `
  attribute vec3 position;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  varying vec2 vLocal;

  void main() {
    vLocal = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const BEAM_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uStrength;
  uniform vec2 uLength;
  varying vec2 vLocal;

  void main() {
    // Brightest at the middle line, fading to its sides and its ends.
    float across = exp(-abs(vLocal.y) / uLength.y * 6.0);
    float along = 1.0 - smoothstep(0.38, 0.5, abs(vLocal.x) / uLength.x);
    float a = across * along * uStrength;
    vec3 col = mix(vec3(1.0, 0.35, 0.6), vec3(1.0), across * 0.7);
    gl_FragColor = vec4(col * a, a);
  }
`;
