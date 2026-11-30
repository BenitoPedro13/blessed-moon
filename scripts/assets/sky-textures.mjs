// Cuts the sky painting into the textures SkyCanvas flows (TASK-living-sky.md).
//
//   node scripts/assets/sky-textures.mjs <master.png>
//
// <master.png> is the Magnific Precision 2× upscale of the approved painting
// (provenance in TASK-illustration-pipeline.md). Writes public/art/sky/:
//   cloud-{4096,2048}.avif  the cloud paint with the gold leaf painted out, and
//                           extended past the edge (wisps are born there)
//   night-{4096,2048}.avif  the sky with the clouds removed, the gold laid back on
//   masks.avif (2048)       R: cloud silhouette · G: gold-leaf alpha ·
//                           B: a wide, soft silhouette (edges dissolve against it)
//   sky.{avif,webp}         the plain painting: CSS first paint and fallback
// Masks are their own texture rather than alpha channels: an RGBA pipeline
// premultiplies on resize/encode and loses the colour under zero alpha, which
// is exactly the colour the flow reveals.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";

const sharp = createRequire(import.meta.url)("sharp");
const MASTER = process.argv[2];
if (!MASTER) throw new Error("usage: node scripts/assets/sky-textures.mjs <master.png>");
const OUT = "public/art/sky";
mkdirSync(OUT, { recursive: true });

const W = 4096;
const meta = await sharp(MASTER).metadata();
const H = Math.round((W * meta.height) / meta.width);
const N = W * H;
/** Blur radii were tuned on a 2400 px painting; scale them to this one. */
const k = W / 2400;
const clamp = (v) => (v < 0 ? 0 : v > 255 ? 255 : v);
const raw = (buf, ch) => sharp(buf, { raw: { width: W, height: H, channels: ch } });
const blur1 = (buf, sigma) => raw(buf, 1).blur(sigma).extractChannel(0).raw().toBuffer();
/** Wide blurs are done at quarter size: same result for a smooth field, far faster. */
async function wideBlur(buf, ch, sigma) {
  const q = { width: Math.round(W / 4), height: Math.round(H / 4) };
  let p = raw(buf, ch).resize(q).blur(sigma / 4).resize(W, H);
  if (ch === 1) p = p.extractChannel(0);
  return p.raw().toBuffer();
}

const rgb = await sharp(MASTER).resize(W, H).removeAlpha().raw().toBuffer();

// 1. what is cloud, what is gold (same rules as the first cut)
const score = Buffer.alloc(N);
const gold = Buffer.alloc(N);
for (let i = 0; i < N; i++) {
  const r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2];
  gold[i] = clamp((r - b - 25) * 4 * Math.min(1, Math.max(r, g, b) / 90));
  score[i] = Math.max(gold[i], clamp(((r - 20) * 4 + (b - 62) * 2) * 2));
}

// 2. the silhouette, holes closed (harder near the foot, where the banks run off the edge)
const soft = await blur1(score, 14 * k);
const body = Buffer.alloc(N);
for (let i = 0; i < N; i++) body[i] = clamp(((soft[i] - 70) / 100) * 255);
const wide = await wideBlur(body, 1, 36 * k);
const wider = await wideBlur(body, 1, 70 * k);
const closed = Buffer.alloc(N);
for (let i = 0; i < N; i++) {
  const foot = Math.min(1, Math.max(0, (Math.floor(i / W) / H - 0.72) / 0.14));
  closed[i] = Math.max(body[i], clamp(((wide[i] - 150) / 60) * 255), clamp(((wider[i] - 70) / 50) * 255 * foot));
}
const alpha = await blur1(closed, 2 * k);

// 3. night: the clouds replaced by the surrounding sky (normalised convolution,
//    regularised toward the night's mean navy far from any sky)
const grown = await blur1(alpha, 10 * k);
const skyW = Buffer.alloc(N);
const skyRGB = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) {
  const s = grown[i] > 8 ? 0 : 255;
  skyW[i] = s;
  for (let c = 0; c < 3; c++) skyRGB[i * 3 + c] = s ? rgb[i * 3 + c] : 0;
}
const skyNum = await wideBlur(skyRGB, 3, 68 * k);
const skyDen = await wideBlur(skyW, 1, 68 * k);
const NAVY = [13, 22, 58];
const night = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) {
  const a = Math.min(1, grown[i] / 160);
  const g = gold[i] / 255;
  for (let c = 0; c < 3; c++) {
    const fill = Math.min(255, (skyNum[i * 3 + c] + 0.04 * NAVY[c]) / (skyDen[i] / 255 + 0.04));
    const plate = rgb[i * 3 + c] * (1 - a) + fill * a;
    night[i * 3 + c] = Math.round(plate * (1 - g) + rgb[i * 3 + c] * g);
  }
}

// 4. cloud paint with the gold painted out, extended past the edge
const goldGrown = await blur1(gold, 3 * k);
const wp = Buffer.alloc(N);
for (let i = 0; i < N; i++) wp[i] = Math.round(alpha[i] * (1 - Math.min(1, (goldGrown[i] * 3) / 255)));
const wpRGB = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) wpRGB[i * 3 + c] = Math.round((rgb[i * 3 + c] * wp[i]) / 255);
const nearNum = await raw(wpRGB, 3).blur(8 * k).raw().toBuffer();
const nearDen = await blur1(wp, 8 * k);
const farNum = await wideBlur(wpRGB, 3, 60 * k);
const farDen = await wideBlur(wp, 1, 60 * k);
const VIOLET = [58, 44, 118];
const cloud = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) {
  const w = wp[i] / 255;
  const t = Math.min(1, nearDen[i] / 255 / 0.2);
  for (let c = 0; c < 3; c++) {
    const near = nearNum[i * 3 + c] / Math.max(1e-3, nearDen[i] / 255);
    const far = (farNum[i * 3 + c] + 0.03 * VIOLET[c]) / (farDen[i] / 255 + 0.03);
    const fill = Math.min(255, t * near + (1 - t) * far);
    cloud[i * 3 + c] = Math.round(rgb[i * 3 + c] * w + fill * (1 - w));
  }
}

const avif = { quality: 60, effort: 6 };
for (const [name, buf] of [["cloud", cloud], ["night", night]]) {
  await raw(buf, 3).avif(avif).toFile(`${OUT}/${name}-4096.avif`);
  await raw(buf, 3).resize(2048).avif(avif).toFile(`${OUT}/${name}-2048.avif`);
}

// 5. the masks: silhouette, gold, and the soft silhouette the edges dissolve against
const field = await wideBlur(alpha, 1, 34 * k);
const masks = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) { masks[i * 3] = alpha[i]; masks[i * 3 + 1] = gold[i]; masks[i * 3 + 2] = field[i]; }
// one size serves both tiers: the gold's own edge comes from `night`, the mask
// only decides where paint gives way to it
await raw(masks, 3).resize(2048).avif({ quality: 72, effort: 6 }).toFile(`${OUT}/masks.avif`);

// 6. the plain painting, at the generator's own size, for CSS
const plain = sharp(MASTER).resize(2752);
await plain.clone().avif({ quality: 58, effort: 6 }).toFile(`${OUT}/sky.avif`);
await plain.clone().webp({ quality: 82, effort: 6 }).toFile(`${OUT}/sky.webp`);

console.log(`sky textures written at ${W}×${H} (aspect ${(W / H).toFixed(4)})`);
