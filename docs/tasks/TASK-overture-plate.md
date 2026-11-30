# TASK: Overture: the hero becomes a framed frontispiece plate

> The first unit of Phase 4 (`TASK-rebrand-illuminated.md`). It is pulled forward because the hero is the page's thesis, and after Phase 1 it still read as "a SaaS hero in gold" (direction correction, 30 Nov).

## Current scenario

`src/components/homepage/hero.tsx` is still the TUI hero:
- `B / S / M / 26` corner labels.
- A semibold sans uppercase "CLARITY IS / THE FEATURE." in flat gold.
- One line about founders and software.
- Two `Cartouche` CTAs (Phase 1).

Nothing frames it. Against `fb3b214…` (the foil book cover) and `image.png`, it is a page *with* ornament, not a plate.

## Planned changes

1. **`FrontispieceFrame`** (`src/components/ornament/frontispiece-frame.tsx`): a viewport-sized foil frame after the book-cover reference.
   - **Rules:** an outer and an inner hairline rule, drawn as CSS borders so they never stretch.
   - **Corners:** quarter-sunburst fans with rays and terminal dots. These are fixed-size SVG, mirrored.
   - **Top crest:** a concave Deco bracket with a small sun.
   - **Sides:** a crescent-in-a-circle at the middle of each side, which hides on mobile.
   - **Bottom:** a rising half sun with rays at the centre, which doubles as the "scroll" cue.
   - **Draw-in:** the rules and rays draw in on first paint via a CSS stroke-dashoffset animation. The base style is the drawn state, and the animation only supplies the earlier undrawn state, so reduced-motion users and dropped animations still get a complete frame. This is the same rule as the boot screen.
2. **`PhaseRing`** (`src/components/ornament/phase-ring.tsx`): the cover's centrepiece. It is a moon inside a ring of 12 small phases.
   - It sits above the headline as the plate's emblem, until the vectorized sun-and-moon medallion (`TASK-illustration-pipeline.md`) is approved and replaces it.
   - It rotates with `--stage-progress` (CSS only, no new rAF).
3. **Hero rewrite**, with the same `ScrollStage` pin, `data-ascii-keyframe="0"` and progress fade:
   - **Removed:** the `B/S/M/26` labels (retired in the umbrella doc).
   - **Eyebrow:** `Blessed Moon · Studio · MMXXVI`, in Aboreto caps between sparkles.
   - **Headline:** *Art, engineered for the web.*, the recommended option in `copy.md`. It is set in Cormorant Garamond Light at display size. "Art," is italic gold foil, done as gradient text clipped to the glyphs; gold here is the foil stamp on a cover, one word only. The rest is parchment. **Flag:** this replaces "Clarity is the feature." ahead of Benito's answer on the copy.md headline question. It is one string and trivially revertible.
   - **Line:** the copy.md overture line.
   - **CTAs:** *Commission a piece* (gold `Cartouche`) and *See the work* (line). The new label follows copy.md's recommendation; the nav CTA stays "Start a project" until the copy pass.
   - **Translations:** the PT strings are added to `pt.json`.

4. **Two faces in the title, and a place for the artistic faces.** Added 30 Nov after Benito's review: *"use two different typefaces in the hero title"* and *"use those really artistic typefaces somewhere"*.
   - **Display lab on `/system`.** Candidate pairs set as the real hero title. The artistic word ("Art,") uses one of Ballet, Kalnia Glaze, Monsieur La Doulaise, Cinzel Decorative, Federant or Pinyon Script, and the rest stays in Cormorant. Each face is loaded only by the `/system` module.
   - **Hero.** It takes the chosen pair. The artistic face is loaded with `next/font` as `--font-flourish`, and is preloaded only on the route that uses it.
   - **Illuminated initials** (`IlluminatedInitial`, `src/components/ornament/illuminated-initial.tsx`). This is where the artistic faces live: one manuscript drop cap per chapter, a decorative capital inside a gilded square with a Nouveau vine, as in an illuminated manuscript.
     - The letter is `aria-hidden`, and the real first letter stays in the text for screen readers.
     - The paid demo faces (Dreams Mount, NEWMOON) can be tried here through the dev-only trial lab, and swapped in after a licence is bought.

**Rejected:** a single stretched full-viewport SVG for the frame. With `preserveAspectRatio="none"` the corners distort at every aspect ratio except the one it was drawn at.

## Why

The hero is the page's thesis. A framed plate with an emblem and display serif is the most direct way to make the first screen *read* as an artwork. It also sets the plate grammar that every later chapter reuses.

## Affected files

| File | Change type | Notes |
|---|---|---|
| `src/components/ornament/frontispiece-frame.tsx` | new | viewport foil frame |
| `src/components/ornament/phase-ring.tsx` | new | ring of moon phases (emblem placeholder) |
| `src/components/ornament/index.ts` | edit | exports |
| `src/components/homepage/hero.tsx` | edit | plate composition, new copy |
| `src/app/globals.css` | edit | `.foil-text`, frame draw-in keyframes |
| `src/lib/i18n/pt.json` | edit | new strings |
| `src/components/system/illuminated-style-tile.tsx` | edit | `/system` panel for the two new components |
| `src/components/system/display-type-lab.tsx` | new | two-face title pairs + initials |
| `src/components/ornament/illuminated-initial.tsx` | new | manuscript drop cap |
| `src/app/[locale]/layout.tsx` | edit | `--font-flourish` |
