/**
 * The living sky and the painted moon in one full-screen pass
 * (TASK-living-sky.md, TASK-moon-bake-off.md). GLSL ES 3.00.
 *
 * Textures, cut from the painting by scripts/assets/sky-textures.mjs:
 *   uNight  the sky with the clouds removed, gold leaf laid on
 *   uCloud  the cloud paint with the gold painted out, extended past the edge
 *   uMasks  R silhouette · G gold leaf · B wide soft silhouette
 *   uMoon   the painted moon, the disc exactly filling the texture (opaque)
 */

/** Image aspect of the painting (4096 × 2286). */
export const SKY_ASPECT = 4096 / 2286;

/**
 * One vortex per painted swirl, read off the painting: centre (x, y as a
 * fraction of the image), radius (fraction of its height) and spin (+ is
 * clockwise on screen, − anticlockwise; magnitude is strength). The left
 * bank turns clockwise, the right bank is its mirror.
 */
export const VORTICES: readonly [number, number, number, number][] = [
  [0.22, 0.677, 0.14, 1.6], // the left bank's great swirl
  [0.069, 0.425, 0.085, 1.2], // above it, at the edge
  [0.06, 0.8, 0.1, 0.9],
  [0.34, 0.86, 0.09, 0.8],
  [0.856, 0.717, 0.14, -1.6], // the right bank's great swirl
  [0.905, 0.48, 0.085, -1.2],
  [0.95, 0.88, 0.1, -0.9],
  [0.64, 0.92, 0.09, -0.8],
];

export const VERT = /* glsl */ `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const FRAG = /* glsl */ `#version 300 es
precision highp float;
out vec4 outColor;

uniform sampler2D uNight;
uniform sampler2D uCloud;
uniform sampler2D uMasks;
uniform sampler2D uMoon;
uniform vec2 uRes;        // canvas, device px
uniform vec4 uCover;      // the painting's box in canvas px: x, y (top), w, h
uniform float uAspect;
uniform float uTime;      // seconds
uniform float uFlow;      // 1 flowing, 0 still (reduced motion: the painting as painted)
uniform vec2 uGlint;      // the lamp's position across the left and right bank (<0: parked)
uniform vec4 uMoonBox;    // centre x, y, radius (canvas px), lit fraction
uniform vec4 uVort[${VORTICES.length}];

const float PERIOD = 8.0;   // seconds per flow phase
const float SWIRL = 0.42;   // radians a swirl's heart turns per phase (× its spin)
const float STREAM = 0.05;  // how far the bank's paint runs per phase (image heights)
const float PULL = 0.12;    // how far a swirl draws paint into itself per phase

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) { return 0.55 * noise(p) + 0.3 * noise(p * 2.03 + 7.1) + 0.15 * noise(p * 4.1 + 3.7); }

// the stream along each bank: up and outward, toward the swirls at the edge
vec2 stream(vec2 q) {
  float side = smoothstep(0.42 * uAspect, 0.58 * uAspect, q.x);
  return normalize(mix(vec2(-1.0, -0.45), vec2(1.0, -0.45), side));
}

// where the paint now at q was ph of a phase ago: each swirl turns it about
// its heart (fastest at the heart, fading out by its radius) and draws it in;
// the stream carries it along the bank. q is in image heights.
vec2 source(vec2 q, float ph) {
  vec2 at = q - stream(q) * STREAM * ph;
  for (int i = 0; i < ${VORTICES.length}; i++) {
    vec4 o = uVort[i];
    vec2 d = at - o.xy;
    float w = exp(-dot(d, d) / (o.z * o.z));
    float ang = -o.w * SWIRL * ph * w;
    float c = cos(ang), s = sin(ang);
    d = vec2(c * d.x - s * d.y, s * d.x + c * d.y) * (1.0 + PULL * abs(o.w) * ph * w);
    at = o.xy + d;
  }
  return at;
}

// --ease-machine's curve: linear(0, .5 18%, .86 34%, 1.02 52%, .995 70%, 1)
float lamp(float s, float pos) {
  float d = (s - pos) / 0.045;
  return pos < -0.5 ? 0.0 : exp(-d * d);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 uv = (p - uCover.xy) / uCover.zw;
  vec2 q = vec2(uv.x * uAspect, uv.y);

  // two samples flowing half a cycle apart, each faded out while it resets;
  // the noise offset keeps the sky from pulsing in step
  float t = uTime / PERIOD + fbm(q * 1.8) * 0.7;
  float phA = fract(t) * uFlow;
  float phB = fract(t + 0.5) * uFlow;
  // sharpened so one sample shows alone most of the time (no double exposure);
  // smoothstep about 0.5 keeps the two weights summing to one
  float mixB = smoothstep(0.32, 0.68, abs(0.5 - fract(t)) * 2.0);
  vec2 qa = source(q, phA);
  vec2 qb = source(q, phB);
  vec2 ua = vec2(qa.x / uAspect, qa.y);
  vec2 ub = vec2(qb.x / uAspect, qb.y);
  vec3 paint = mix(texture(uCloud, ua).rgb, texture(uCloud, ub).rgb, mixB);
  vec3 shape = mix(texture(uMasks, ua).rgb, texture(uMasks, ub).rgb, mixB);

  // the edge is born upstream and dissolves into the swirls: the silhouette
  // re-thresholded against noise that travels with the stream
  vec2 run = stream(q) * uTime * 0.012;
  float drift = fbm((q - run) * 6.0 + vec2(0.0, uTime * 0.02));
  float edge = clamp(mix(shape.r, shape.b, 0.5) + (drift - 0.5) * 0.55, 0.0, 1.0);
  float cloudA = mix(shape.r, smoothstep(0.32, 0.6, edge), uFlow);

  vec4 still = texture(uMasks, uv);
  float gold = still.g;
  vec3 night = texture(uNight, uv).rgb;
  vec3 sky = night;

  // the painted moon, behind the clouds and the gold: lit by a terminator at the same geometry as the crest's
  // phases (lit limb on the right), broken by the paint's own value
  vec2 m = (p - uMoonBox.xy) / uMoonBox.z;
  float md = length(m);
  float lit = uMoonBox.w;
  sky += vec3(0.95, 0.88, 0.7) * 0.09 * lit * lit * exp(-max(md - 1.0, 0.0) * 7.0) * step(1.0, md);
  if (md < 1.0) {
    vec2 muv = m * 0.5 + 0.5;
    vec3 tex = texture(uMoon, muv).rgb;
    // the terminator follows the relief broadly (the paint's value, blurred by a
    // coarse mip), never pixel by pixel; its softness is a few device pixels
    float relief = dot(textureLod(uMoon, muv, 4.0).rgb, vec3(0.3, 0.59, 0.11));
    float xt = (1.0 - 2.0 * lit) * sqrt(max(0.0, 1.0 - m.y * m.y));
    float edgeIn = m.x - xt + (relief - 0.6) * 0.06;
    float soft = 0.018 + 2.5 / uMoonBox.z;
    float on = smoothstep(-soft, soft, edgeIn);
    float shade = 0.82 + 0.18 * smoothstep(0.0, 0.45, edgeIn);
    float gilt = clamp((tex.r - tex.b - 0.22) * 6.0, 0.0, 1.0); // the gold leaf, not the cream paint
    // the dark side: night, with only the gilt (rim, crater edges) faintly
    // catching earthshine, like the outlined phases on the moth card
    vec3 dark = tex * 0.075 + vec3(0.012, 0.02, 0.055); // a little earthshine
    dark = mix(dark, tex * 0.4, gilt * 0.45);
    vec3 moon = mix(dark, tex * shade, on);
    // the disc cut here, antialiased over one device pixel at any size
    float disc = clamp((1.0 - md) * uMoonBox.z, 0.0, 1.0);
    sky = mix(sky, moon, disc);
  }

  // the clouds flow over it; the gold leaf of the cloud banks (near a cloud: still.b, the soft field)
  // stays over the moon; the painted star specks in the open sky do not
  float leaf = gold * smoothstep(0.08, 0.35, still.b);
  vec3 col = mix(sky, paint, cloudA * (1.0 - gold));
  col = mix(col, night, leaf);

  // the lamp swung past the gold leaf, one bank at a time
  float sL = uv.x / 0.56 + uv.y * 0.22;
  float sR = (uv.x - 0.44) / 0.56 + uv.y * 0.22;
  float sideR = smoothstep(0.45, 0.55, uv.x);
  float light = mix(lamp(sL, uGlint.x), lamp(sR, uGlint.y), sideR);
  col += vec3(1.0, 0.95, 0.82) * light * gold * 0.6;

  outColor = vec4(col, 1.0);
}
`;

/** `--ease-machine` (globals.css) sampled as a function, for the lamp's travel. */
const MACHINE: [number, number][] = [[0, 0], [0.18, 0.5], [0.34, 0.86], [0.52, 1.02], [0.7, 0.995], [1, 1]];
export function easeMachine(x: number) {
  for (let i = 1; i < MACHINE.length; i++) {
    const [x1, y1] = MACHINE[i];
    if (x <= x1) {
      const [x0, y0] = MACHINE[i - 1];
      return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return 1;
}

/** `--ease-escapement`: cubic-bezier(.34, 1.56, .5, 1), solved for x. */
export function easeEscapement(x: number) {
  const [x1, y1, x2, y2] = [0.34, 1.56, 0.5, 1];
  const bez = (t: number, a: number, b: number) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  let lo = 0, hi = 1, t = x;
  for (let i = 0; i < 20; i++) {
    t = (lo + hi) / 2;
    if (bez(t, x1, x2) < x) lo = t; else hi = t;
  }
  return bez(t, y1, y2);
}
