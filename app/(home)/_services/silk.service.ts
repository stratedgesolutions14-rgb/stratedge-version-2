/*
 * Shaders for the hero's silk backdrop (see useSilkBackdrop): a sheet of satin
 * in the brand colours, folding slowly. The folds are a height field; its
 * slope gives each pixel a normal, which is lit like fabric (soft diffuse plus
 * a long, sharp sheen along each crease).
 */

export const SILK_VERTEX = /* glsl */ `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

export const SILK_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uProgress; // 0 to 1 through the pinned hero
  uniform vec2 uPointer;   // in the same space as p below
  uniform float uPointerAmt;

  const vec3 NIGHT = vec3(0.071, 0.031, 0.106);
  // Deep, muted brand colours: the silk sits in shadow and only its creases
  // catch the light.
  const vec3 PLUM = vec3(0.17, 0.06, 0.21);
  const vec3 PINK = vec3(0.46, 0.13, 0.27);
  const vec3 RED = vec3(0.4, 0.02, 0.08);
  const vec3 SHEEN = vec3(0.95, 0.66, 0.82);

  // The fabric's height at p: a few long waves, each bent by the one before.
  float height(vec2 p) {
    float t = uTime * 0.12;
    vec2 q = p;
    q.y += 0.35 * sin(q.x * 1.3 + t * 2.0);
    q.x += 0.25 * sin(q.y * 1.7 - t * 1.6);
    float h = sin(q.x * 1.6 + q.y * 2.4 + t * 2.4);
    h += 0.5 * sin(q.x * 3.1 - q.y * 1.2 - t * 1.8 + h);
    h += 0.25 * sin(q.x * 5.3 + q.y * 4.1 + t * 3.0 + h * 1.5);
    // The pointer pushes a soft swell through the cloth. The distance is
    // rounded off at the centre (the +0.09), so the swell has no sharp tip.
    vec2 v = p - uPointer;
    float d2 = dot(v, v);
    float d = sqrt(d2 + 0.09);
    h += uPointerAmt * 0.22 * sin(d * 6.0 - uTime * 2.0) * exp(-d2 * 1.5);
    return h;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    vec2 screen = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

    // The fabric pattern turns and drifts as the hero's scenes play.
    float a = -0.5 + uProgress * 0.9;
    vec2 p = mat2(cos(a), -sin(a), sin(a), cos(a)) * screen;
    p += vec2(uProgress * 0.4, -uProgress * 0.2);
    p *= 1.7;

    float e = 0.004;
    float h = height(p);
    vec3 n = normalize(vec3(height(p - vec2(e, 0.0)) - height(p + vec2(e, 0.0)),
                            height(p - vec2(0.0, e)) - height(p + vec2(0.0, e)),
                            e * 7.0));

    vec3 light = normalize(vec3(-0.5, 0.6, 0.65));
    float diffuse = clamp(dot(n, light), 0.0, 1.0);
    vec3 halfway = normalize(light + vec3(0.0, 0.0, 1.0));
    float sheen = pow(clamp(dot(n, halfway), 0.0, 1.0), 90.0);

    // Colour follows the height: plum in the troughs, pink and red on the crests.
    float k = 0.5 + 0.25 * h;
    vec3 cloth = mix(PLUM, PINK, smoothstep(0.3, 0.9, k));
    cloth = mix(cloth, RED, smoothstep(0.65, 1.05, k) * 0.55);
    vec3 col = cloth * (0.12 + 0.6 * diffuse) + SHEEN * sheen * 0.4;

    // The silk is a wide ribbon sweeping up from the lower left to the upper
    // right; it lifts as the scenes play, and stays dim under the text.
    float t = uTime * 0.05;
    float centre = -0.32 + 0.42 * screen.x + 0.1 * sin(screen.x * 2.2 + t * 6.0) + uProgress * 0.35;
    float ribbon = 1.0 - smoothstep(0.1, 0.38, abs(screen.y - centre));
    float clearText = mix(0.3, 1.0, smoothstep(0.25, 0.8, uv.x));
    float amount = ribbon * clearText * 0.85;

    gl_FragColor = vec4(mix(NIGHT, col, amount), 1.0);
  }
`;
