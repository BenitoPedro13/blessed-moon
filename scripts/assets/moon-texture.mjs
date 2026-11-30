// Keys the painted moon (TASK-moon-bake-off.md) to a disc and crops it tight,
// so the disc is exactly the texture: SkyCanvas maps the unit disc to it.
//
//   node scripts/assets/moon-texture.mjs <moon.png>
//
// Writes public/art/sky/moon.avif (1024², opaque: SkyCanvas cuts the disc itself)
// and moon-still.webp (512², the same disc for the CSS fallback).
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";

const sharp = createRequire(import.meta.url)("sharp");
const SRC = process.argv[2];
if (!SRC) throw new Error("usage: node scripts/assets/moon-texture.mjs <moon.png>");
mkdirSync("public/art/sky", { recursive: true });

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// the disc: everything clearly brighter than the black ground
let x0 = W, y0 = H, x1 = 0, y1 = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3;
    if (data[i] + data[i + 1] + data[i + 2] > 150) {
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
}
const cx = (x0 + x1) / 2;
const cy = (y0 + y1) / 2;
// a hair inside the gold rim's outer edge, so no black ground survives the key
const r = Math.min(x1 - x0, y1 - y0) / 2 - 2;
const side = Math.round(r * 2);
const crop = { left: Math.round(cx - r), top: Math.round(cy - r), width: side, height: side };

// 1024 is ~2.5× the largest the disc is ever drawn (r 6.5rem at DPR 2)
const SIZE = 1024;
const disc = await sharp(SRC).removeAlpha().extract(crop).resize(SIZE, SIZE, { kernel: "lanczos3" }).raw().toBuffer();
const rgba = Buffer.alloc(SIZE * SIZE * 4);
const R = SIZE / 2;
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    const i = y * SIZE + x;
    const d = Math.hypot(x + 0.5 - R, y + 0.5 - R);
    rgba[i * 4] = disc[i * 3]; rgba[i * 4 + 1] = disc[i * 3 + 1]; rgba[i * 4 + 2] = disc[i * 3 + 2];
    rgba[i * 4 + 3] = Math.round(Math.min(1, Math.max(0, R - d - 0.5)) * 255);
  }
}
const img = () => sharp(rgba, { raw: { width: SIZE, height: SIZE, channels: 4 } });
// the GPU texture is opaque: the disc is exactly the texture, so the shader cuts it
// analytically (antialiased at device resolution) and AVIF needs no alpha plane
await sharp(disc, { raw: { width: SIZE, height: SIZE, channels: 3 } }).avif({ quality: 80, effort: 6 }).toFile("public/art/sky/moon.avif");
await img().resize(512).webp({ quality: 86, alphaQuality: 95, effort: 6 }).toFile("public/art/sky/moon-still.webp");
console.log("moon disc", { cx, cy, r, crop });
