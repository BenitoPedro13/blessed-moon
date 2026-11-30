# TASK: Illuminated foundations: tokens, type, texture, ornament, chrome

> Phase 1 of `TASK-rebrand-illuminated.md`. Work happens on the `rebrand-illuminated` branch.
> Global tokens change here, but the page composites are only rebuilt in Phase 4, so `main`
> (auto-deployed by Vercel) keeps the current site until the whole rebrand merges.

## Current scenario

- **Tokens:** `src/app/globals.css` `.dark` holds the TUI palette (`#050505` ground, `#ff6a1f` amber, cool-cast white-alpha surfaces) and the `--cell-*` terminal grid. `::selection` hardcodes amber.
- **Fonts:** `src/app/[locale]/layout.tsx` loads Space Grotesk (`--font-sans`) and JetBrains Mono (`--font-geist-mono`).
- **Ornament:** the only ornament exists as prototypes inside `src/components/system/illuminated-style-tile.tsx` (Phase 0).
- **Chrome:**
  - `section-heading.tsx` renders mono `01 / LABEL`.
  - `terminal-panel.tsx` renders a title-barred terminal window.
  - `site-nav.tsx` uses mono links, the `Blessed_Moon` wordmark and a square amber CTA.
  - `ui/button.tsx` is shadcn's default with `rounded-lg` (flattened to 0 by `--radius: 0`).
- **Background:** the star field is `#e9e7e1` box-shadow stars, and the ASCII moon is tinted `#c9c7c0`.

## Planned changes

1. **Tokens** (`globals.css` `.dark`). Palette from the approved style tile:
   - `--background` `#0B1024`.
   - `--card`/`--popover`/`--secondary`/`--muted` `#0E1636`.
   - `--panel` = royal at 0.55 alpha, `--panel-edge` = sapphire at 0.7.
   - `--border`/`--input` = sapphire alphas.
   - `--primary`/`--ring` `#D9B56A`, `--primary-foreground` `#0B1024`.
   - `--foreground` `#F2EADB`, `--muted-foreground` `#A9B3CC`.
   - New: `--gold-sheen` `#F3DFA2`, `--gold-shadow` `#8A6A2F`, `--nebula` `#5B3FA8`, `--royal` `#112250`, `--sapphire` `#3C507D`, exposed as Tailwind colours.
   - `::selection` becomes gold.
   - Sidebar tokens are aligned to the same values.
   - The `--cell-*` tokens stay until Phase 4 removes their last user (`cell-grid.tsx`).
2. **Ground:** the body gets a fixed nebula + grain background, so navy is never flat (refs rule 4). The grain is an inline SVG feTurbulence data URI, from the same recipe as mario/desmolde. It is static, with no animation and no JS. Stars become warm parchment.
3. **Type** (pairing A, "Atlas"):
   - Cormorant Garamond as `--font-display` (the display serif, light and italic).
   - ~~Aboreto~~ → **Cinzel** (semibold by default) as `--font-caps`, for eyebrows, nav and CTAs. Aboreto's single hairline weight was unreadable at 10–12px on the painted ground (Benito, 30 Nov). Cinzel is Roman inscription caps, so it still reads as engraving. Caps tracking was tightened from 0.2–0.4em to 0.14–0.24em, and sizes went up by 1px.
   - Commissioner as `--font-sans` (body, `FLAR` 70 set on `html`).
   - JetBrains Mono stays as `--font-mono` for tiny technical labels.
   - `--font-heading` points at the display face.
   - Swapping to a licensed face later means changing one `next/font` call.
4. **Paid-font trial lab** (dev only):
   - Benito drops personal-use demo files (`.otf`/`.ttf`/`.woff2`) into the gitignored `fonts-trial/`.
   - A route handler `src/app/fonts-trial/[file]/route.ts` serves them **only when `NODE_ENV === "development"`**, and 404s otherwise.
   - A `/system` panel lists the folder and sets the headline in each face. Production builds show an explanatory empty state.
   - The files are never committed or deployed.
5. **Ornament library** (`src/components/ornament/`), promoted from the style tile and themed by `currentColor`. All are server-safe static SVG:
   - `Sparkle`.
   - `DecoDivider` (diamond, fan, chevron).
   - `Sunburst`.
   - `MoonPhase`, with the illuminated fraction computed from `lit`.
   - `GildedFrame`: a fluid frame made of hairline double rule, corner knots and an optional crest. It is built from absolutely positioned SVG corners and CSS borders, so it works at any aspect.
   - `TarotPlate`: fixed aspect, with an arch window.
   - The style tile is rewritten to use the library and the live tokens. That makes it the `/system` panel for these components (§3.1).
6. **Chrome:**
   - **`section-heading.tsx`:** `number` renders as a Roman numeral when numeric, with a `·` separator and Aboreto caps in gold-muted, flanked by a sparkle. The API is unchanged, so every caller keeps working.
   - **`terminal-panel.tsx`:** `WINDOW_FRAME`/`TITLEBAR`/`BODY` are restyled as a gilded plate (hairline sapphire double rule via `outline` + `border`, gold corner knots via a background gradient), with the export names unchanged.
     - The `status` slot renders in Aboreto caps.
     - The morph stage keeps working untouched until Phase 4 retires it from `/`.
   - **`site-nav.tsx`:**
     - The wordmark becomes "Blessed Moon" in the display italic.
     - Links are set in Aboreto caps.
     - The CTA becomes a gold-foil button labelled "Start a project". That label stays until the copy is approved in Phase 4.
   - **`site-footer.tsx`:** caps and a divider.
   - **`ui/button.tsx`:**
     - `default` becomes a gold-foil gradient with night text.
     - `outline` becomes a gold hairline.
     - The focus ring becomes a sheen outline with an offset.
     - `rounded-*` is removed, so radius stays 0.
   - **Moon tint:** `ascii-canvas.tsx` `MOON_OPTIONS.color` changes to parchment-gold as a stopgap until Phase 2 decides the moon.

7. **`Cartouche`** (`src/components/ornament/cartouche.tsx` + `.cartouche` in `globals.css`). This was added after Benito's direction correction: the plain gold-foil button read as a theme.
   - **Shape:** an elongated Deco plaque (a hexagon with fixed-width tips).
   - **Rule:** four stacked hexagons draw the engraved double rule.
   - **Flourishes:** Nouveau whiplash flourishes leave both points.
   - **Hover:** a band of light crosses the metal (reduced motion: none).
   - **Variants:**
     - `gold` (the one filled gold on a screen) and `line` (secondary).
     - Sizes `sm`/`md`/`lg`.
   - **Usage:** used by the nav CTA and the hero.
   - **Element:** it renders a localized link or a button.
   - **Second pass:** Benito said the plaque still looked flat.
     - The foil gradient is now real gold leaf (an AI texture) under a bevel: a lit top edge and a shadowed foot.
     - The inner field is recessed, with the opposite bevel.
     - ~~The letters are debossed~~ → **third pass** ("can't read the buttons"): the leaf texture now lives only on the rim. The inscription field is burnished almost smooth, because the leaf seams were crossing the letters. Labels are set in Cinzel Bold at 12.5–13.5px in near-black.
     - The plaque has a cast shadow and a faint warm bloom.
     - Press drops the plate 1.5px on the escapement easing (`TASK-mechanical-motion.md`).

**Perf finding:** the first ground used `background-attachment: fixed` on `body`. That dropped `/` from 60.0 to **50.9 fps** median, with 7.0% of frames over 33ms (`pnpm run profile --cpu 4 --runs 5`), because Chromium repainted the whole ground every scroll frame. The fix moves it to a `position: fixed` `body::before` layer, which is composited once.

**Not in this phase:**
- Page composites, the homepage structure and copy (Phase 4).
- The logo, icons and OG images (Phase 5).
- The boot overlay's look (Phase 4, frontispiece).

**Rejected:** loading the ornament as an icon font or external SVG sprite. Inline components keep `currentColor` theming and need no extra request.

## Why

Phases 2–4 all build on these primitives. Doing tokens, type and ornament first means:
- the moon bake-off is judged against the real ground;
- page rebuilds compose existing parts instead of inventing them per page.

Keeping the export names of `terminal-panel.tsx` and the `SectionHeading` API avoids touching about 20 callers that Phase 4 rewrites anyway.

## Affected files

| File | Change type | Notes |
|---|---|---|
| `src/app/globals.css` | edit | palette, new colour tokens, font tokens, ground, selection |
| `src/app/[locale]/layout.tsx` | edit | Cormorant Garamond, Aboreto, Commissioner; star colour |
| `src/components/ornament/*.tsx` | new | Sparkle, DecoDivider, Sunburst, MoonPhase, GildedFrame, TarotPlate, index |
| `src/components/system/illuminated-style-tile.tsx` | edit | uses the library and the live tokens |
| `src/components/system/font-trial-lab.tsx` | new | dev-only paid-demo specimens |
| `src/app/fonts-trial/[file]/route.ts` | new | dev-only file server for `fonts-trial/` |
| `src/app/[locale]/system/page.tsx` | edit | mounts the trial lab |
| `src/components/section-heading.tsx` | edit | Roman numeral, caps, sparkle |
| `src/components/terminal-panel.tsx` | edit | gilded plate styling, same exports |
| `src/components/site-nav.tsx` | edit | wordmark, caps links, gold CTA |
| `src/components/site-footer.tsx` | edit | caps, divider |
| `src/components/ui/button.tsx` | edit | gold foil, hairline outline, sheen focus |
| `src/components/ascii-canvas.tsx` | edit | moon tint (stopgap) |
| `src/components/ornament/cartouche.tsx` | new | ornamental CTA (direction correction) |
| `src/components/homepage/hero.tsx` | edit | hero CTAs → `Cartouche` (only change to a composite this phase) |
| `src/components/scroll-particles.tsx` | edit | particle palette → parchment + gold |
| `src/components/react-bits/border-glow.{tsx,css}` | edit | default glow colour → gold |

## Verification

- `pnpm lint`, `pnpm build`.
- `/system` screenshots at desktop and mobile.
- `pnpm run profile --cpu 4 --runs 5` on `/` vs `docs/design/rebrand/baseline-profile.txt`, because the fixed grain background is the one new paint cost.
- `SCROLL_CHECK_URL=… node scripts/check-page-scroll.mjs` before merge.

## Status

- [x] Tokens, ground, type, trial lab, ornament library, chrome, `Cartouche`. Lint and build pass.
- [x] Perf regression found and fixed in code (`body::before`). Re-profiling is **deferred by Benito** ("finish first, improve performance later"). Re-run it before the branch merges.
- [ ] The full scroll check is also deferred to the pre-merge pass.
