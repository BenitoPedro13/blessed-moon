# TASK: Illustration pipeline: painted sky and engraved medallions (AI → site)

> Phase 3 of `TASK-rebrand-illuminated.md`. Pulled forward by the direction correction: "the
> website a piece of art, not a feeling of art direction". The refs are *pictures*, so the site
> needs pictures, not only tokens and hairlines.

## Current scenario

The ground is a flat navy fill with CSS radial washes, paper grain and box-shadow stars (Phase 1). The refs' centre of gravity is different:
- `image.png`: violet gouache clouds with gold brush strokes, and an engraved sun-and-moon.
- `fb3b214…`: a dense foil plate.

There is no figurative illustration anywhere on the site.

## Planned changes

1. **Brief (one illustrator, one brush).** Every piece shares this prompt stem: *gouache and gold-leaf, celestial Art Nouveau, ultramarine/royal-navy/violet with gold foil strokes, no text, no figures from any franchise*. Two families come from it:
   - **Painted grounds.** Full-bleed raster paintings: a sky of swirling violet and ultramarine clouds with gold-leaf brush strokes along the cloud edges. The upper-centre stays dark for type. They are delivered as AVIF/WebP at two crops: desktop 16:9 and mobile 9:16.
   - **Engraved emblems.** Gold line art on black, made for vectorization: a sun-and-moon medallion (the hero/frontispiece emblem). More emblems later (moth, cloud scrolls, starred arch), one per chapter.
2. **Generation:**
   - Tool and model: Magnific `images_generate`, with Nano Banana 2.1 for paintings and line art.
   - Cost: about 135 credits per image, on a balance of 44,160.
   - Candidates go straight into the `rebrand-illuminated` branch, so Benito judges them in context. Nothing reaches `main` without his approval of each piece.
   - No reference images are uploaded. The refs are third-party mood boards, so the style is described in words only.
3. **Vectorization.** Emblems go through Magnific `images_to_svg`. Paths are then simplified and recoloured to `currentColor`, and stored as components in `src/components/ornament/art/`.
4. **Delivery.** Paintings live in `public/art/` and are served through `next/image`, or through CSS `image-set()` for the fixed ground layer.
   - **Size budget:** 350KB desktop and 200KB mobile per painting.
   - **Fallback:** the CSS wash from Phase 1 stays underneath, so a failed or slow image still leaves a correct page.
5. **Provenance.** Each shipped piece gets a row in the table below and in the README credits. It records the tool, the model, the date and the prompt stem.

## Why

- **Painting carries the brief.** Ornament in code can draw frames, but it cannot paint a sky, and the painterly layer is half of what the refs say.
- **The images are pre-rendered.** A pre-rendered painting costs one image decode, which is far cheaper than a live shader. It also lets the "living painted sky" (old Phase 6) be judged against a real target later.
- **Benito asked for this route.** He won't draw, and he asked for AI art plus vectorization.

## Affected files

| File | Change type | Notes |
|---|---|---|
| `public/art/*.avif`, `*.webp` | new | painted grounds (after approval) |
| `src/components/ornament/art/*.tsx` | new | vectorized emblems (after approval) |
| `src/app/globals.css` | edit | ground layer uses the painting over the CSS wash |
| `src/components/system/illuminated-style-tile.tsx` | edit | candidates panel |
| `README.md` | edit | credits / provenance |

## Provenance

| Piece | Tool / model | Date | Status |
|---|---|---|---|
| Painted night sky (was `public/art/sky-night.*`; now cut into `public/art/sky/*` by `scripts/assets/sky-textures.mjs`, TASK-living-sky.md) | Magnific · Nano Banana 2.1 · text only; upscaled 2× with Magnific ultra (270 credits) to a 5504 px master | 30 Nov 2026 | in branch, awaiting Benito |
| Gold-leaf texture (`public/art/gold-leaf.webp`): `Cartouche` metal | Magnific · Nano Banana 2.1 · text only | 30 Nov 2026 | in branch, awaiting Benito |
| Sun-and-moon medallion (`public/art/medallion-sun-moon.webp`) | Magnific · Nano Banana 2.1 · text only. Black keyed to alpha with `sharp` (no vectorizing, which would lose the hatching) | 30 Nov 2026 | in branch, awaiting Benito |
| One hand, two tools (`public/art/emblem-one-hand.webp`): Manifesto | Magnific · Nano Banana 2.1 2k · text only, black keyed to alpha with `sharp` · 65 credits | 30 Nov 2026 | in branch, awaiting Benito |
| Four commission emblems (`public/art/emblem-{sun-eye,crescent-quill,comet-stage,orrery-gears}.webp`): What I make | Magnific · Nano Banana 2.1 2k · text only, one 2×2 sheet cropped into quadrants, keyed · 65 credits | 30 Nov 2026 | in branch, awaiting Benito |
| Commission ring (`public/art/commission-ring.webp`): Commission | Magnific · Nano Banana 2.1 2k · text only, keyed · 65 credits | 30 Nov 2026 | in branch, awaiting Benito |
| Painted moon (`public/art/sky/moon*.webp`, cut by `scripts/assets/moon-texture.mjs`): the sky moon, TASK-moon-bake-off.md | Magnific · Nano Banana 2.1 2k · text only, 2 candidates · 130 credits; chosen: gold crater rims | 30 Nov 2026 | in branch, awaiting Benito |
| 2× upscales of the four engraving sheets (hand, ring, medallion, emblem sheet) for vectorizing, TASK-vector-engravings.md | Magnific ultra upscale · 4 × 270 = 1,080 credits | 30 Nov 2026 | masters kept outside the repo |

Credits this round (30 Nov 2026): upscales 5 × 270 = 1,350; moons 2 × 65 = 130; total 1,480.
Masters (not in the repo, re-downloadable from Magnific): sky `jUmSbe7LD0`, emblem sheet
`cpJD2sg0eP`, hand `Cq0HIzSEEy`, ring `Xm3tT9cBfo`, medallion `SyCOr11Ub8`, moon `rgIlHorxtc`.
