# TASK: The living painted sky (paint that flows into its swirls, light on the gold)

> Phase 6 of `TASK-rebrand-illuminated.md`, folded into the homepage work. Benito, 30 Nov 2026:
> *"don't forget to animate this background"*, then, on the continuation brief: *"the living painted
> sky that was promised: clouds separated into layers that drift and breathe on slow, offset loops,
> and light running along the gold (a highlight masked by the gold-leaf alpha), with mechanical
> timing."*

## Current scenario

- The ground is one AI painting (`public/art/sky-night.{avif,webp}`, provenance in
  `TASK-illustration-pipeline.md`), a background of `body::before` (fixed, `cover`, anchored to
  the bottom). It is completely still; only `StarsBackground` moves.
- It was served at 2400 px wide from a 2752 px original, so on a 2560 px DPR 2 monitor it is
  stretched ~2.1× and reads soft (Benito: *"the images look pixelated, blurry"*).

## First attempt, rejected (30 Nov 2026)

The painting was cut into a sky plate and two cloud banks, and the banks moved as CSS layers
(ratchet drift + breathing scale). Benito, watching it live: *"I thought the clouds would move
like being born, going in the direction of the swirls and disappearing, as if flowing … it's just
zooming sometimes … I really thought this would be part of the background in WebGL."*

He is right: a transform moves a bank as one rigid flat, so the only thing it can say is
"slide" or "zoom". Paint flowing into a swirl is a per-pixel effect. What survives from the first
attempt: the separation pipeline (cloud mask, gold mask, cloud-free sky plate), the light on the
gold, and the `cover`-registered canvas.

## Planned changes

### 1. Sharper source (done, credits below)

Magnific Precision (sublime) 2× of the original sky (2752 → 5504 px), 270 credits, approved by
Benito. Textures are cut from that master at 4096 px (desktop) and 2048 px (phones).

### 2. Textures (`scripts/assets/sky-textures.mjs <master.png>`)

Replaces `sky-layers.mjs` (same separation, new outputs). From the master:

- **`cloud-{4096,2048}.webp`** (RGBA): RGB is the cloud paint with the gold leaf painted out
  (normalised-convolution infill from the surrounding paint), so paint can flow under the gold
  without dragging gold along; A is the cloud silhouette (holes closed).
- **`night-{4096,2048}.webp`** (RGBA): RGB is the sky with the clouds removed (night infill) and
  the gold leaf laid back on top; A is the gold-leaf alpha.
- **`field.webp`** (small, 1024 px): R is a wide, soft version of the silhouette, used to let the
  cloud edges dissolve and re-form.
- **`sky.{avif,webp}`** (2752 px): the plain painting, the CSS fallback and first paint.

### 3. `SkyGround` + `SkyCanvas`

- `SkyGround` (server): the fixed ground layer: the plain painting as CSS (first paint, no-JS,
  no-WebGL fallback), the canvas slot, and the grain on top. `body::before` keeps only the washes.
- `SkyCanvas` (client, one WebGL2 context): draws the sky and the moon (`TASK-moon-bake-off.md`)
  in one full-screen pass, registered to the painting's `cover` box. Fades in over the CSS
  painting once its textures are on the GPU, then the CSS painting is hidden.
- **Frame loop, not a new rAF:** it subscribes to `frame-loop.ts` (`write` only, no layout reads)
  and draws at 30 fps while settled (the flow is slow), every frame while the moon is ticking.
  The loop already stops in a hidden tab.

### 4. The shader

- **Flow field.** Analytic, from the painting itself: one vortex per painted swirl (the two large
  ones at 22 %/68 % and 86 %/72 %, clockwise on the left, mirrored on the right, and the smaller
  ones around them), each a tangential flow with a slight inward pull, plus a slow stream along
  each bank toward its swirls. So the paint runs *into* the swirls, as painted.
- **Flowing paint.** The standard two-phase flow-map: the paint is sampled twice, displaced along
  the field by two phases half a cycle apart, and cross-faded so each sample resets while it is
  invisible; a noise offset per region keeps the whole sky from pulsing in step. The silhouette
  flows with the paint.
- **Born and dissolving.** The cloud edge is re-thresholded against slow animated noise over the
  soft silhouette, so wisps form a little outside the painted edge and dissolve back.
- **Gold stays.** The leaf is drawn undisplaced on top: the gilding is fixed ornament and the
  paint moves under it, which keeps the gold crisp (the part of the painting with fine detail).
- **Light on the gold, with mechanical timing.** A narrow band of lamp light crosses each bank's
  gold leaf now and then, eased with the same curve as `--ease-machine` (fast travel, hard stop,
  small rebound), the left bank's pass and the right's out of step.
- **Reduced motion:** the canvas draws once, undisplaced, and only redraws when the moon's phase
  changes (which then snaps, no ticks). **No WebGL2:** the CSS painting stays; nothing is lost
  but the motion.

### Rejected

- *CSS layers on rails* (first attempt): rigid; reads as zoom (Benito).
- *A second WebGL context for the moon:* one canvas draws both; the ASCII moon's worker context
  is retired with it (`TASK-moon-bake-off.md`), so the page still owns one GPU context.
- *SVG `feDisplacementMap`:* software-rendered per frame, full screen.

## Why

- The painting is the ground the whole site stands on, and it was the only still part of the art.
- Cost: one GPU context (replacing the ASCII moon's), ~2 texture fetches per pixel per layer at
  30 fps, about 1.5–2 MB of textures on desktop (less on phones). Verify with the pre-merge
  profile (Benito's run).

## Affected files

| File | Change type | Notes |
|---|---|---|
| `docs/tasks/TASK-living-sky.md` | new | this document |
| `scripts/assets/sky-textures.mjs` | new | master → GPU textures + CSS fallback |
| `public/art/sky/*` | new | generated textures |
| `public/art/sky-night.{avif,webp}` | delete | replaced by `public/art/sky/sky.*` |
| `src/components/sky-ground.tsx` | new | fixed ground: CSS painting, canvas, grain |
| `src/components/sky-canvas.tsx` | new | WebGL2 sky + moon, frame-loop subscriber |
| `src/lib/sky/sky-shader.ts` | new | GLSL + the flow field (vortices from the painting) |
| `src/lib/sky/moon-phase.ts` | new | the moon's phase, set by the homepage stage |
| `src/app/[locale]/layout.tsx` | edit | mounts `SkyGround` (only that line is committed; Benito's local AsciiCanvas change stays his) |
| `src/app/globals.css` | edit | `body::before` keeps the washes; `.sky-*` |
| `src/app/[locale]/system/page.tsx` | edit | `/system` panel: the textures and which path rendered (`data-sky-path`) |
| `docs/tasks/TASK-illustration-pipeline.md` | edit | provenance: upscale, derived textures |
| `CLAUDE.md`, `README.md` | edit | ground is WebGL with a CSS fallback |

## Verification

- At t = 0 / reduced motion the canvas must match the CSS painting (registration).
- Frames sampled across a cycle at DPR 2: no gold smearing, no seams, edges dissolving softly.
- `pnpm lint`, typecheck, `pnpm build`. Deferred to pre-merge (Benito): `pnpm run profile`.

## Status

- [x] Upscaled master (270 credits)
- [x] Textures: AVIF colour planes (cloud, night) at 4096/2048 and one AVIF mask
      texture (silhouette · gold · soft field): an RGBA pipeline premultiplies on
      resize and loses the colour under zero alpha, which is what the flow reveals.
      Desktop ≈ 1.1 MB, phone tier ≈ 0.4 MB.
- [x] Shader + canvas. After Benito's first look ("não vejo as nuvens pintadas se
      movendo"), the displacement became a real turn about each swirl's heart
      (`SWIRL`) plus a stream along each bank (`STREAM`); the two-phase crossfade is
      sharpened (smoothstep) so one sample shows alone most of the time and the
      swirls never read double-exposed. Canvas DPR cap raised 1.5 → 2 (at 1.5 a
      Retina screen saw the moon and gold soft).
- [x] Review at DPR 2 (frames 2 s / 6 s apart: strokes travel, swirl hearts stay
      sharp), `/system` panel (`SkyPathReadout`, `data-sky`).
- [ ] Mobile composition (Benito: the moon is tiny and the clouds barely show on a
      phone): its own task.
