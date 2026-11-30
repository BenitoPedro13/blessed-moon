# TASK: The moon bake-off: the painted moon replaces the ASCII moon

> Phase 2 of `TASK-rebrand-illuminated.md`, which planned *"engraved re-skin vs painted-stroke moon,
> side by side, then choose; Benito leans painted"* and a *"phase-light channel that orbits the
> scene's directional light"*. This document was planned and never written; it is written now, at
> the point the choice is made.

## Current scenario

- The site's moon is the ASCII `AsciiObject` (three.js scene of `moon.glb` rendered to glyphs in an
  OffscreenCanvas worker, `ascii-canvas.tsx`), from the TUI era. Benito has it commented out of the
  root layout locally; on `main` it still renders.
- The homepage's waxing motif already exists in ornament: the crest's rack carriage
  (`PhaseRule`, `PHASE_STATIONS`) steps one phase per chapter. The moon in the sky does not.

## Decision

**Painted wins; the engraved re-skin is not built.** Benito, 30 Nov 2026 (continuation brief):
*"the painted moon in place of the ASCII moon … the phase advances in ticks"*, and *"it should be
part of the WebGL background, like the bake-off moon"*. Reasons, for the record:

- The ground is now a painting; an engraved or glyph moon on it would be a second medium.
- Engraving is already the language of the emblems and the crest. The moon is the one heavy thing
  (refs rule 3: hairlines plus one heavy thing), and paint gives it that weight.
- The phase is light, not a mask: a painted sphere lit from an orbiting direction gives a soft,
  brushy terminator that no clip path can.

## Planned changes

1. **The painting.** Magnific · Nano Banana 2.1 · 2k · text prompt only (no reference upload), the
   sky's brief stem: a front-facing, *evenly lit* full moon in parchment and moonlit blue-grey
   gouache, violet seas, gold-leaf crater rims and rim, on black. Two candidates (130 credits,
   approved); the chosen one is keyed to a disc with alpha and cropped tight
   (`scripts/assets/moon-texture.mjs` → `public/art/sky/moon.webp`). Even lighting matters: the
   shader supplies the phase.
2. **The phase-light channel** (in the sky shader, `TASK-living-sky.md`): the disc is treated as a
   sphere; the light orbits it, `φ = acos(1 − 2·lit)`, lit limb on the right (waxing). The
   terminator is softened and broken by the paint's own value, so it reads brushed. The dark side
   keeps a faint earthshine and its gold rim, like the moth card's outlined phases.
3. **Ticks.** The phase only changes when the stage changes chapter (`moon-phase.ts`, set by
   `HomeStage` at a segment boundary, never per frame). Each change is played as three escapement
   ticks (`--ease-escapement`'s curve, `--tick` each), like the crest carriage.
   - Hero: a thin crescent (0.08). Chapters I–VI: `PHASE_STATIONS[1…6]`, full at Commission.
   - Other routes: full (the blessed moon) until their own units choose.
   - Reduced motion: the phase snaps. Flow mode (stacked chapters): the chapter in view sets it.
4. **Where it hangs:** the upper right of the sky, clear of the nav and of the plate's text column,
   sized from the viewport height. Behind everything (it is ground, not content).
5. **Retire the ASCII moon from the layout.** `ascii-canvas.tsx`, the worker and the engine stay in
   the codebase (the `/system` panel and the social moon capture use them) but no page mounts it.
   The `data-ascii-keyframe` markers stay (cheap, and `check-page-scroll.mjs` reads them).

### Rejected

- *Engraved re-skin of the ASCII moon:* a second medium on a painted ground (above).
- *A 3D sphere with the painting as texture (three.js):* a perspective sphere shows the painting's
  edge strokes foreshortened; the flat painted disc with sphere *lighting* is how a painter paints
  a moon, and it avoids loading three.js at all.
- *CSS masks per station:* hard-edged terminator, and no ticks between stations.

## Why

The moon is the brand's name and the homepage's motif; on the TUI moon's retirement it must be the
same art as the sky, and the waxing has to happen in the sky, not only on the crest.

## Affected files

| File | Change type | Notes |
|---|---|---|
| `docs/tasks/TASK-moon-bake-off.md` | new | this document |
| `scripts/assets/moon-texture.mjs` | new | key + crop the painting |
| `public/art/sky/moon.webp` | new | the disc |
| `src/lib/sky/sky-shader.ts` | edit | moon pass |
| `src/lib/sky/moon-phase.ts` | new | station → lit fraction, tick timing |
| `src/components/chapter/home-stage.tsx` | edit | sets the phase at segment boundaries |
| `src/app/[locale]/layout.tsx` | edit | AsciiCanvas no longer mounted |
| `docs/tasks/TASK-illustration-pipeline.md` | edit | provenance |
| `CLAUDE.md` | edit | moon rules: painted, WebGL ground; worker rules apply to the retained ASCII code only |

## Second pass (30 Nov 2026, Benito: "ainda está um cado pixelada", "poderia ir se movendo no céu")

- **Sharper:** the moon texture at the master's native disc (~1760 px, no
  resample) instead of 1024; the terminator broken less by the paint's value and
  smoothed over a device-pixel width, so it no longer stair-steps.
- **It travels:** the moon rises as it waxes. Its place is a function of the lit
  fraction it is showing, so it moves on the same three escapement ticks as the
  phase and needs no new API: the Overture's thin crescent sits lower and further
  right, the full moon (Commission, every other page) at the `--moon-*` base.
  The path stays in the top-right quadrant, where no chapter puts text. On top of
  that a slow ambient drift (two incommensurate sines, ~±1.2vw/±1vh, about a
  minute each), off under reduced motion.
- **Behind the clouds:** the moon is drawn into the sky before the cloud paint
  and the banks' gold leaf, so as it rises it passes behind them (the painted
  star specks in the open sky are not leaf and stay behind the moon).
- **Everything follows:** SkyCanvas writes `--moon-dx/--moon-dy` (px) on the root
  only when the offset moved ≥ 0.5 px — about once a second while drifting, every
  frame only during a tick — and the stage pane's window and the star field's mask
  add them to `--moon-x/--moon-y`.

## Status

- [x] Painting generated (2 candidates, 130 credits); chosen: the one with gold crater rims
- [x] Texture (1024 disc), shader pass in SkyCanvas, 3 escapement ticks per change,
      placement (`--moon-*` on `:root`; the stage pane and the star field open a
      window around the disc)
- [x] Review at DPR 2: the star field no longer shines through the disc; the dark
      side is night with only the gilt catching earthshine
- [x] Second pass (Benito, 30 Nov: "um cado pixelada", "ir se movendo no céu"):
      opaque 1024 AVIF cut analytically at device resolution, a smooth terminator,
      rise-with-phase + slow drift, behind the cloud banks
- The layout stops mounting `AsciiCanvas` in Benito's own uncommitted change; it is
  left to him to commit.
