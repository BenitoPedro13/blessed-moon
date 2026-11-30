# TASK: Homepage chapters become composed plates (Illuminated, Phase 4, homepage)

> The homepage unit of Phase 4 (`TASK-rebrand-illuminated.md` → "Information architecture").
> Benito, 30 Nov 2026: *"turn the homepage chapters into composed plates … the work becomes
> arched tarot plates … the process becomes four moon phases … transitions follow the
> mechanical language … the page's motif is the moon waxing, from new to full at Commission."*
> The hero (`TASK-overture-plate.md`) is already a plate; everything under it still reads as
> the old terminal window with a card grid.

## Current scenario

`src/app/[locale]/page.tsx` renders:
- `Hero`: the Overture plate (frame, orrery medallion, two-face title, cartouches). Done.
- **One `ScrollMorphStage`** holding five layers in a single terminal-styled window:
  `AboutTeaser` ("Built to last longer than the brief.", the `8` token), `ServicesFocus`
  (8 cards), `HowWeWork` (4 rolling counters), `SelectedWork` (3 in production), `PricingTable`
  (the `1`). It carries the 8 → 4 → 3 → 1 handoff, the `data-ascii-keyframe` markers and the
  `home-section-reached` analytics (600ms dwell).
- `PageCta`: the shared amber-era band ("next transmission", mono button).

Against the refs (`edac1b4…` slide system, `image copy.png` moth tarot card, `a86a821…`
commission ring) this is a gold theme over a SaaS card grid: exactly the trap the direction
correction names.

## Planned changes

### 1. The chapter grammar (`src/components/chapter/`)

Every chapter after the hero is a **plate**: one viewport-sized framed composition, pinned by a
`ScrollStage`, opened and closed by a mechanism.

- **`Chapter`** (`chapter.tsx`, client): `<section>` with `id`, `data-ascii-keyframe`,
  `data-chapter`, an anchor alias, the `ScrollStage` and the three layers below. Props: `numeral`,
  `label`, `phase` (lit fraction 0–1), `keyframe`, `analytics`, `close` (default true), children.
- **`PlateFrame`** (`plate-frame.tsx`, server-safe SVG): the chapter's frame, a sibling of the
  hero's `FrontispieceFrame` but quieter, so the hero stays the loudest plate:
  - two hairline rules (CSS borders, never stretched);
  - Nouveau corner scrolls (fixed-size SVG, mirrored);
  - **the top crest is a phase rule**: seven moons from new to full on a hairline, the
    chapter's own phase drawn large and lit in foil, the rest small and outlined. Walking down
    the page, the lit moon moves right and fills: the waxing motif is legible on every plate.
  - a foot ornament (diamond and dots).
- **`ChapterInitial`**: the heading opens with an `IlluminatedInitial` in Cinzel Decorative
  (`--font-initial`). The letter is computed from the *translated* heading, so PT gets its own
  capital; the real first letter stays in the `<h2>` as `sr-only`.

### 2. The mechanism: an iris that ratchets (`globals.css`, `.chapter-*`)

`TASK-mechanical-motion.md` rules 1 and 4 (ratchet, never glide; hard stops). CSS only, keyed
off the `--stage-progress` the `ScrollStage` already writes through `frame-loop.ts`: **no new
rAF, no new frame-loop subscriber, no JS per frame.**

- **Aperture value** `--o` (0 closed … 1 open), quantized:
  - opening in 4 ticks over the first 20% of the pin: `min(1, round(down, p·20, 1) / 4)`;
  - closing in 4 ticks over the last 14% (`round(up, (1 − p)·28, 1) / 4`), except on the last
    chapter, which opens and stays open into the footer.
- **Iris**: the plate content is clipped by `circle(r)` with `r = o² · 2400px`, so it opens from
  a pinhole and sweeps past the corners on the last tick. A gilded rim (hairline circles and
  tick marks, `vector-effect: non-scaling-stroke`) rides the clip edge, `scale(r / 100)`, and
  fades out once open. Each tick is a `var(--tick)` transition on `--ease-machine`: fast travel,
  hard stop, small rebound.
- **Dial** (closed state): while the iris is shut, the viewport centre shows the chapter's dial:
  a 48-tooth gear (the hero orrery's), the chapter's moon phase in it, its numeral and name in
  Cinzel. It turns one tooth per tick as the iris opens and falls away by the second tick.
  Scrolling between chapters therefore shows the moon in the dial growing a phase each time:
  the transition *is* the motif.
- **Safe by default** (the boot-screen rule: base state = final visible state):
  - the iris only engages once the chapter has mounted (`data-iris="armed"` set in an effect).
    No JS, or JS that fails: every plate is open, the dial hidden;
  - `[data-scroll-stage="flow"]` (content taller than the viewport, mobile, reduced motion):
    open, no dial, no ticks;
  - `:focus-within` forces the plate open, so a keyboard user never focuses a clipped link
    (WCAG 2.4.11).
- **Anchors** (`#make`, `#services`, `#engagements`, `#pricing`) sit on a marker 30% into the
  pin, where the iris has finished opening (top in flow mode), so nav links land on an open
  plate, not on a shut dial.

### 3. The chapters (copy from `docs/design/rebrand/copy.md`, recommended options)

| # | Chapter | Phase | Composition (refs) |
|---|---|---|---|
| I | **Manifesto** | crescent 0.18 | Display paragraph with the drop cap; a sun-and-moon diptych of two pill-arch windows (`596076…`, `999b62…`): *The art* / *The engineering*; "Two disciplines, one hand." + *About the studio*. Centre emblem: an engraved hand holding a brush and a compass (AI, see §5). |
| II | **The Work** | first quarter 0.5 | "Worlds, not templates." Four `TarotPlate`s (moth card + Deco arch cards): Lunares, Desmolde, MOS Rio 2027, Mario Carvalho. The project's own cover is clipped into the arch window (per-project focal point), Roman numeral above, title band with the material. Each plate is a link to `/work/[slug]`; hover lifts it on `--ease-machine`. *All work →*. |
| III | **What I make** (`#make`) | gibbous 0.68 | "Four kinds of commission." Four arch columns (`edac1b4…` three-arch slide), an engraved emblem in each arch, title, one line, what it covers; *Social media strategy →* kept. |
| IV | **Process** | 0.8 | "From new moon to full." Four moons on a dotted orbit (moth card's phase row): new, crescent, half, full, each with its step. The moons ratchet lit one by one across the pin (CSS, `--stage-progress`). |
| V | **Engagements** (`#engagements`) | 0.92 | "One scope, agreed before the work begins." One gilded ledger plate, rows separated by diamond rules (`edac1b4…` dotted-rule slide): the three tiers, *quoted on a call*, the social strategy link, and the note. **Deviation:** the umbrella IA says "arched plates"; arches are already What I make's grammar two plates earlier, and a ledger is the honest form for "no rate card". |
| VI | **Commission** | full 1.0 | "Bring me the brief. I'll bring the world." The `a86a821…` ring: a large gilded ring with Nouveau swirls (AI, §5) holding the heading, the line, the gold `Cartouche` and the email. The ring *is* the full moon: the blessed moon. |

`PageCta` stays for the other routes until their own Phase 4 units; the homepage no longer uses it.

### 4. Retired from the homepage

- `ScrollMorphStage` on `/` and the five layers: `about-teaser.tsx`, `services-focus.tsx`,
  `how-we-work.tsx`, `selected-work.tsx`, `pricing-table.tsx` are deleted (no other users).
- `ScrollMorphStage`, `morph-tokens.ts` and `morph-count.tsx` stay: `/work`, `/about` and the
  `/system` specimen still use them until their own units.
- **Analytics kept:** `home-section-reached` keeps its enum (dashboard continuity on
  `/analytics-plan/live` panel 06): manifesto → `about`, make → `services`, process →
  `process`, work → `work`, engagements → `pricing`. Reported by `Chapter` through an
  `IntersectionObserver` (≥ 50% visible for 600ms, once per view), which works in both pinned
  and flow modes and adds no frame work.
- **Moon keyframes kept:** chapters carry `data-ascii-keyframe` 1–6 on their sections; the
  ASCII moon keeps parking from keyframe 2 until Phase 2 replaces it.

### 5. Illustrations (`TASK-illustration-pipeline.md`)

Magnific · Nano Banana 2.1 · text prompt only, no reference uploaded, same brief stem.
Engraved gold line art on black, black keyed to alpha with `sharp` (as the medallion), so the
hatching survives. Candidates go into the branch for Benito's review; provenance rows are added
to `TASK-illustration-pipeline.md` with the credit cost.

1. **One hand, two tools**: a hand holding a paintbrush and a drafting compass, sun and crescent
   behind (Manifesto).
2. **Four commission emblems** in one 2×2 sheet, split with `images_split_grid`: a sun with an
   eye (living websites), a crescent with a quill (brand worlds), a comet over a theatre arch
   (interactive pieces), an orrery gear with a star (engineering).
3. **The commission ring**: a gilded ring wreathed in Art Nouveau whiplash swirls and small
   stars, empty dark centre (Commission).

Fallback while any piece is unapproved or missing: the code-drawn `PhaseRing`/`Sunburst`
ornaments, so the page never depends on a raster to be correct.

### 6. Copy (proposed, flagged for approval)

All strings come from `copy.md`'s recommended options; nothing new is invented about the work.
New lines not in `copy.md`, flagged:
- Dial captions reuse the chapter names; tarot plate footers are the year.
- Make columns' "covers" lines use today's service names.
- PT translations for every new string are added to `pt.json` (proposed, Benito approves).

The nav keeps "Services"/"Pricing" (their anchors resolve to the new chapters through aliases)
until the nav copy (`Work · What I make · About · Commission`) is approved.

**Rejected:**
- *Keeping `ScrollMorphStage` and restyling its window as a plate.* One window morphing between
  sections is the terminal concept; the IA wants six different compositions, and the umbrella
  doc retires the rule.
- *A JS-driven iris (clip path written per frame).* Quantized CSS transitions give the ratchet
  for free and keep the frame loop untouched.
- *Shutter blades covering the viewport* (closed state = an opaque plate). It hides the painted
  sky for a whole viewport of scroll at every chapter; the iris keeps the ground visible.

## Why

- The homepage is where the repositioning is argued, and its body is still the terminal: the
  hero promises art and the next screen delivers a card grid.
- The plate grammar (frame, phase-rule crest, initial, iris) is reusable by `/work`, `/about` and
  `/contact` in their own units.
- The cost is CSS and static SVG plus three generated pieces; no new runtime, no new loop.

## Affected files

| File | Change type | Notes |
|---|---|---|
| `docs/tasks/TASK-illuminated-homepage-chapters.md` | new | this document |
| `src/components/chapter/chapter.tsx` | new | section + ScrollStage + iris + dial + analytics |
| `src/components/chapter/plate-frame.tsx` | new | chapter frame with phase-rule crest |
| `src/components/chapter/phase-dial.tsx` | new | closed-iris dial |
| `src/components/chapter/chapter-heading.tsx` | new | eyebrow + illuminated initial + heading |
| `src/components/homepage/manifesto.tsx` | new | chapter I |
| `src/components/homepage/the-work.tsx` | new | chapter II, tarot plates |
| `src/components/homepage/what-i-make.tsx` | new | chapter III |
| `src/components/homepage/process.tsx` | new | chapter IV |
| `src/components/homepage/engagements.tsx` | new | chapter V |
| `src/components/homepage/commission.tsx` | new | chapter VI |
| `src/components/homepage/{about-teaser,services-focus,how-we-work,selected-work,pricing-table}.tsx` | delete | retired layers |
| `src/components/ornament/tarot-plate.tsx` | edit | image slot in the arch, filled body, link/hover |
| `src/components/ornament/phase-rule.tsx` | new | row of phases (crest) |
| `src/components/ornament/index.ts` | edit | exports |
| `src/app/[locale]/page.tsx` | edit | Hero + six chapters + footer |
| `src/app/globals.css` | edit | `.chapter-*` iris/dial/rim, process ratchet, tarot hover |
| `src/lib/i18n/pt.json` | edit | proposed PT strings |
| `public/art/*.webp` | new | the three illustrations (after generation) |
| `src/app/[locale]/system/page.tsx` | edit | `/system` panel for the chapter components |
| `docs/tasks/TASK-illustration-pipeline.md` | edit | provenance + credits |
| `CLAUDE.md` | edit | homepage rules: chapters replace the one window, waxing moon replaces 8→4→3→1 |
| `README.md` | edit | status |

## Verification

- `pnpm lint`, `pnpm build`.
- Screenshots at 1440×900 and 390×844, plus DPR 2 close-ups of every heading, initial, plate
  caption and control; each judged against the ref named in §3 before Benito sees it.
- Reduced motion and no-JS: every plate open and readable.
- **Deferred to pre-merge (Benito):** `pnpm run profile` and the long `check-page-scroll.mjs`.

## Status

- [x] Grammar (Chapter, PlateFrame, PhaseRule crest, PhaseDial, iris), typecheck clean
- [x] Six chapters built; desktop 1440×900 reviewed twice against the refs (veil added for legibility, then opened at the edges so the sky stays visible)
- [x] Illustrations generated, keyed, placed (195 credits, awaiting Benito)
- [ ] Remaining from the DPR 2 review: the "e-commerce" break in Make's 4th column, Lunares photo narrower than its arch, the Engineering arch's moon reads weak beside the sunburst
- [ ] Mobile (390×844), reduced-motion/no-JS pass, PT strings in `pt.json`, `/system` panel, CLAUDE.md/README updates, `pnpm build`
- Deferred to pre-merge (Benito): profile, long scroll check

## Second pass (Benito's review, 30 Nov 2026), planned, not built

Benito: *"I don't feel the movement as part of a mechanism … people need to read in the right
order … the manifesto is a wall of text, I didn't understand what I do or how it's different …
I read 'The art' before 'Two disciplines, one hand' … we need new photos … all the cards are
identical … the site isn't interactive, I don't feel any movement except scroll … a great idea
executed weakly."*

### Diagnosis

1. **The iris is a mask, not a machine.** Nothing visible *causes* it: a circle grows, but no
   part turns to make it grow, and the dial's gear vanishes on the first tick. A mechanism reads
   as one when you see cause → effect (a gear turns, a rack advances, a latch locks).
2. **Nothing lives at rest.** Only the hero's orrery idles. Machines tick; the chapters are
   still pictures once open.
3. **No interaction.** Hover changes nothing of substance; cards, arches, moons and the ledger
   don't respond to the pointer.
4. **Reading order fights the layout.** The Manifesto's grid puts "The art" (left column) before
   the thesis (centre), and the paragraph is five dense lines that never says plainly what is
   offered or why it differs.
5. **Repetition.** Four identical cards; screenshots cropped to "S.MOL" and "RIO" fragments
   because landscape captures are forced into portrait arches.
6. **The boxed initial before a one-line heading** reads as "W | orlds".

### Plan

- **Replace the clip iris with an assembly sequence**, still CSS off the quantized
  `--stage-progress` (no rAF):
  - tick 1: the frame's rules extend from the centre and the corner latches turn 90° and lock;
  - tick 2: the heading plate drops onto its stop;
  - tick 3: the main content slides up on its rail, items staggered one tooth apart;
  - tick 4: links and secondary lines.
  Closing runs it backwards. Every move is transform/opacity (compositor-friendly, cheaper than
  the clip path).
- **A visible drive train on every plate**: the foot diamond becomes a meshed gear and pinion
  (engraved), counter-rotating one tooth per tick and idling on the escapement at rest. **The
  crest becomes a rack**: the lit moon is a carriage that steps from the previous chapter's
  station to this one as the plate assembles, so the waxing happens mechanically on screen.
- **Idle life**: gear trains tick; a few sparkles per plate twinkle on staggered loops; the
  Commission ring turns one notch every couple of seconds like a clock. All off under reduced
  motion.
- **Interaction** (pointer events write CSS vars directly; no rAF):
  - tarot cards: pointer tilt with a moving gold sheen, lift out of the spread on hover;
  - arch panels: the emblem turns a tick, the arch lifts, the inner rule brightens;
  - process moons: hovering a step turns its wheel and lights it;
  - ledger rows: a pawl slides along the dotted leader to the hovered row.
  Opt-in tick sounds through the existing sound provider later.
- **Manifesto rewritten as a sequence, top to bottom** (copy proposed, flagged):
  1. "Most of the web is assembled." (small, muted)
  2. "Some of it is *made*." (display; *made* in the flourish face)
  3. the hand emblem with "Two disciplines, one hand." directly under it;
  4. the two halves hanging from the emblem by engraved arms, one short line each:
     *The art*: "I art-direct, illustrate and animate a world for your brand."
     *The engineering*: "I build it to load fast, work for everyone, and stay yours to edit."
  5. the difference: "No hand-off between the person who imagines it and the person who builds it."
     + *About the studio*.
- **The Work as a tarot spread, not a row**: the cards are fanned on an arc (−7°, −2.5°, 2.5°, 7°),
  and each one is its own card:
  - a window shape per card: round arch, pointed arch, ogee, porthole;
  - a project tint in the card wash (Lunares violet, Desmolde red, MOS turquoise, Mario forest);
  - a glyph by the numeral: crescent, torn edge, drips, leaf.
  **New portrait captures** of the live sites (660×810 and 440×540 at DPR 2, several moments
  into each opening). They are being taken into the session scratchpad; pick the frames and
  store them as `public/projects/<slug>/plate.webp`.
- **Headings**: the illuminated initial becomes a bare versal (the decorative capital in foil
  with a vine behind it, on the baseline, no box) so the word reads whole. The boxed drop cap
  stays for paragraph openings.
- Then the remaining first-pass items (mobile, PT, `/system`, docs, build).
