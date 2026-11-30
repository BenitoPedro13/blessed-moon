# TASK: Rebrand to "Illuminated": a studio that brings art to the web

> Umbrella task. Approved 30 Nov 2026 after a planning session over the 27 references in
> `docs/refs/rebranding/` and the art-led sibling projects (lunares, desmolde, mario,
> mos-rio-2027-pitch, slowco). Each phase below opens its own `TASK-*.md` before code;
> this document is the contract for the direction and the order.

## Current scenario

The site sells careful software engineering in a dark terminal/TUI skin:
- **Palette and type:** near-black ground with a single amber accent (`#ff6a1f`), Space Grotesk set alongside JetBrains Mono.
- **Moon:** an ASCII moon rendered in an OffscreenCanvas worker.
- **Opening:** a fastfetch-style boot screen.
- **Homepage body:** one morphing terminal window, with an 8 → 4 → 3 → 1 numeral handoff between sections.

Strategy, positioning and microcopy ("next transmission", `B / S / M`, status words) are all written in that voice. `CLAUDE.md` §0 turns the look into rules: no border-radius, one terminal window, the 8 → 4 → 3 → 1 count, and amber as the only warm hue.

What's missing is the studio's actual strongest proof. The portfolio's art-led work is invisible in the current framing, which is set up for "founders who need software that holds up":
- **Lunares:** painted WebGL.
- **Desmolde:** paper, tear and paint.
- **MOS Rio 2027:** a live spray-paint wall.
- **Mario Carvalho:** a drawn forest.

## Planned changes

### Positioning

Benito's words: *"I want to sell that I bring art to the web, not only software engineering."* The site becomes an artwork, while still doing an agency site's job:
- It leads with the art-led portfolio.
- It makes the offer legible.
- It keeps the engagements and the enquiry form.

Engineering stays as the reason the art lasts. It is no longer the headline.

Benito explicitly authorised restructuring the whole site; the TUI does not need to survive.

### Concept: "Illuminated"

The brand essence is already *Illuminated precision*, and it becomes literal:
- **Illuminated** stands for gold leaf, the illuminated manuscript and the celestial atlas. That is Art Nouveau's organic line, and it carries the art.
- **Precision** stands for engraving and Art Deco geometry, and it carries the engineering.

Arcane's Piltover is the spirit (craft meeting progress), not a source: no names, assets or likenesses from it.

**Decided in planning:**
- **Palette:** celestial night.

  | Role | Name | Hex |
  |---|---|---|
  | Ground | Night ink | `#0B1024` |
  | Surfaces | Royal | `#112250` |
  | Edges | Sapphire | `#3C507D` |
  | Gold foil (the only warm hue) | Gold | `#D9B56A` |
  | Gold sheen | Sheen | `#F3DFA2` |
  | Gold shadow | Shadow | `#8A6A2F` |
  | Text | Parchment | `#F2EADB` |
  | Muted | Moonlit grey | `#A9B3CC` |
  | Atmosphere only | Nebula violet | `#5B3FA8` |

  The site stays dark-only.
- **Moon:** build the engraved re-skin and the painted-stroke moon side by side, then choose. Benito leans toward painted.
- **Type:** free faces now, wired through a single `--font-display` token. The paid reference faces are trialled through personal-use demos that are never committed or deployed.
- **Illustration:** ornament is authored in code. Figurative art is AI-generated and then vectorized, and Benito approves every piece before it ships.

### Motion: a celestial machine

Benito asked for Arcane-like mechanical movement. The motion language is an orrery: ratchets, meshed gears, escapement ticks and hard stops. It is specified in `TASK-mechanical-motion.md`. The art is the face; the machine turns it.

### Through-line motif: the moon waxes

The homepage begins on a new moon, and each chapter advances one phase. The commission CTA lands on the **full moon**, the "blessed moon".
- **How it's built:** a light-angle channel in `moon-transform.ts` that orbits the existing scene's directional light.
- **What it replaces:** the 8 → 4 → 3 → 1 count, as the homepage's single object in flight.
- **Other pages:** `/work` and `/about` each choose their own motif. The rule "share the token language, never the motif" carries over.

### Information architecture

Routes are unchanged: `/`, `/work`, `/work/[slug]`, `/about`, `/contact` and the `/pt` variants. Content and layout are rebuilt.

**Homepage chapters:**

| # | Chapter | Selling job | Moon |
|---|---|---|---|
| 0 | Frontispiece (first visit only) | An arched gilded plate opens onto a true colophon. Keeps the existing gate logic. | new |
| 1 | Overture | Headline, one line, and two CTAs: *Commission a piece* and *See the work*. | thin crescent |
| 2 | Manifesto | Made, not just built. Art and engineering are two disciplines in one hand. | crescent |
| 3 | The Work | 4–5 immersive plates of art-led projects, plus "all work". | first quarter |
| 4 | What I make | Living websites, brand worlds, interactive pieces, and the engineering underneath. Social strategy stays linked. | gibbous |
| 5 | Process | Four steps as four moon phases. | waxing gibbous |
| 6 | Engagements | The existing tiers as arched plates. No rate card, per the handoff. | near full |
| 7 | Commission | A gold CTA to `/contact`. | full |

**Other routes:**
- **`/work`:** a gallery of tarot-card plates (arch frame, Roman numeral, title band). Art-led projects come first, and the category filter stays. The chosen title travels into the case page.
- **`/work/[slug]`:** an editorial case study with a hero plate in the project's own colour. The `studio-data.ts` chapters are set as illuminated sections.
- **`/about`:** "Two disciplines, one hand". The values chips stay word for word as gilded cartouches.
- **`/contact`:** "Commission". One gilded plate holds the existing form. The enquiry backend is unchanged.
- **Nav:** Work · What I make · About · Commission (gold) · language.

All new copy is drafted in `docs/design/rebrand/copy.md` and approved before it is built. The `pt.json` keys follow.

### Kept vs. retired

**Kept** (infrastructure, unchanged rules):
- `frame-loop.ts`, the single rAF loop where reads never interleave with writes.
- Lenis, `scroll-progress.ts` and `ScrollStage`.
- The moon worker, with its DOM-optional engine and main-thread fallback. three.js must never be statically imported into a page bundle.
- The boot gate and its `bm-boot-seen` once-per-visitor plumbing.
- The sound provider.
- SEO/OG plumbing and i18n.
- Every `data-*` hook the scripts use. Where one moves, the script changes in the same task.

**Retired:**
- The single terminal window on `/`, along with `cell-grid`, the terminal styling in `terminal-panel.tsx`, the 8 → 4 → 3 → 1 tokens and the `B / S / M` labels.
- The keyboard sounds.
- The unused canvasui components, unless the new design uses them.

### Direction correction (30 Nov 2026, after the first Phase 1 screenshots)

Benito: *"I still feel the buttons and etc too simple. I really want this rebranding to make the
website a piece of art, not to have a feeling of the art direction."*

**The trap:** tokens plus thin gold ornament over ordinary UI reads as *styled*. It is a theme, not
an artwork.

**The bar from here on:**
- **Controls are objects.** A button is an engraved gold cartouche with flourishes and light, not
  a gold rectangle (`Cartouche`, Phase 1). The same applies to nav, cards, form fields and dividers.
- **Illustration and paint are the substance, not garnish.**
  - Each homepage chapter is a composed illustrated plate.
  - The painted moon and a painted sky are the ground the whole site stands on, not an optional
    Phase 6.
  - Phase 3's illustration set is scene-scale (full plates), not small emblems.
- **Measure "art" by the refs, not by UI conventions.** If a section would look at home in a SaaS
  template with a gold palette swap, it is not done.

### Phases (each gets its own task doc)

| Phase | Task doc | Scope |
|---|---|---|
| 0 | this doc | Direction docs, reference synthesis, copy draft, perf baseline, `/system` style tile |
| 1 | `TASK-illuminated-foundations.md` | Tokens, type, paper grain, ornament library, chrome |
| 2 | `TASK-moon-bake-off.md` | Engraved vs painted moon, the phase-light channel, choice |
| 3 | `TASK-illustration-pipeline.md` | Brief, AI generation, vectorization, review |
| 4 | `TASK-illuminated-pages.md` | Homepage chapters, `/work`, case pages, `/about`, `/contact` |
| 5 | `TASK-illuminated-brand-surfaces.md` | Logo, icons, OG/social art, metadata, sounds |
| 6 | folded into 2 | **Animate the painted sky** (Benito, 30 Nov: "don't forget to animate this background"). The AI painting `public/art/sky-night.*` is the approved ground. Bring it alive: cloud drift, gold-leaf shimmer, mechanical timing. Ships only if the perf median holds |

### CLAUDE.md rules this rebrand rewrites (at the end of the phase that makes each true)

| Today | Becomes |
|---|---|
| Sharp corners / no border-radius | No *generic* rounding. Arches, chamfers and ornamental corners are drawn (SVG / `clip-path`), and `--radius` stays `0` for primitives. |
| Surfaces cool, accent amber | Surfaces cool (navy), accent gold. Still the only warm hue, and nebula violet is atmosphere only. |
| ONE terminal window | Retired. Chapters compose freely; gilded frames are a component, not a container rule. |
| 8 → 4 → 3 → 1 is the morph mechanism | The waxing moon is the homepage motif. |
| ASCII moon | Whichever moon wins Phase 2. Engine and worker rules unchanged. |
| Boot: fastfetch lockup | Frontispiece and colophon. The "animations only supply an earlier state" rule is unchanged. |

## Why

- **The portfolio has outgrown the frame.** The studio's most distinctive work is art-led, and the current site sells the thing everyone else also sells.
- **The positioning is a change in what's sold.** That is why it can't be done in the skin alone: the IA has to put the work first, rename the offer and change the closing ask ("Commission").
- **Phasing is driven by risk.**
  - Direction and copy get approved before pages are touched.
  - The moon is decided by measurement and a recording, not by argument.
  - Generated art is reviewed piece by piece.
- **Cost:** most composites are rebuilt, and the moon gets a second rendering mode. `CLAUDE.md`, `docs/design-handoff.md`, `README.md` and `/system` all need substantial rewrites as phases land.

## Affected files

| File | Change type | Notes |
|---|---|---|
| `docs/tasks/TASK-rebrand-illuminated.md` | new | this document |
| `docs/refs/rebranding/README.md` | new | references grouped by role → component |
| `docs/design/rebrand/copy.md` | new | IA and every line of new copy, for approval |
| `docs/design/rebrand/baseline-profile.txt` | new | perf medians before any change (Phase 0) |
| `.gitignore` | edit | ignore the reference images and `fonts-trial/` |
| `src/app/[locale]/system/page.tsx` | edit | Phase 0 style tile at the top (palette + contrast, type, ornament, gilded frame, button, moon phases) |
| `src/components/system/illuminated-style-tile.tsx` | new | the style tile itself; self-contained, uses no global token change yet |
| later phases | — | listed in each phase's own task doc |

## Status

- [x] Plan approved (30 Nov 2026)
- [x] Phase 0: references README, copy draft (awaiting Benito's answers), baseline (60.0 fps median on `/` and `/work`), style tile on `/system`
- Reference images are gitignored (third-party, mood only); only `README.md` is committed.
- [ ] Phase 1 … 6
