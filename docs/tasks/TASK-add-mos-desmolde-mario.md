# TASK: Add MOS Rio 2027, Desmolde and Mario Carvalho to /work

## 1. Current scenario

`STUDIO_PROJECTS` holds 22 case studies (catalogue numbers up to 23). Three November 2026 projects
are live on public URLs but not on `/work`:

| Repo | What it is | Public state (checked 2026-11-30) |
|---|---|---|
| `mos-rio-2027-pitch` (+ definition in `meeting-of-styles-rio-2027`) | One-page pitch of the proposed site for a Rio edition of Meeting of Styles: a plaster wall painted live in spray (Canvas 2D), intro of Raios's artworks, presenter mode, per-guest link, a collective wall (QR → phones → names painted on the big screen, AWS Lambda + DynamoDB) | `mos-rio-proposal.vercel.app`, 200, `noindex`. Presented, decision pending (Benito, 2026-11-30) |
| `desmolde` | Movement site + Temporada 1 event platform for Desmolde, independent fashion, Rio: WebGL paper/paint/curtain ground, RSVP invitation, venue map, walkable pixel-art building | `www.desmolde.com.br`, 200, `noindex`. Event on 05.12.2026 |
| `mario` | Site for Mario Carvalho, psychologist and psychoanalyst: home + four service pages, a drawn Atlantic forest ("Mata") | review link `mario-carvalho.vercel.app/lab/site`, 200, `noindex`. Not launched; CRP number and some texts still "A definir com Mario" |

## 2. Planned changes

### Content decisions (Benito, 2026-11-30)

- All three clients may be named.
- **MOS**: captures show the wall and Raios's intro artworks (Benito has the authorisation); the
  three archive photos of `@meetingofstylesbrasil` (slide "A história colada no muro") are **not**
  captured. Live link included. Outcome copy: presented, decision pending. Video, if any, silent
  (the music is not licensed for a website).
- **Mario**: shown in the **Mata** direction ("o orvalho não deve ser a final, devemos seguir com a
  mata"). The review deploy still defaults to Orvalho, so captures use `?gota=mata` and hide the
  review-only background switch. Framed as in review, not launched. Frames showing the
  "A definir com Mario" placeholders (footer, CRP) are not used.
- **Desmolde**: captures avoid frames where a participant's face is the subject (the scene's
  people, speakers); the site shows them, the case study doesn't need to.

### `/work`

- Three `STUDIO_PROJECTS` entries at the top of the array, by latest activity: `desmolde`
  (index 25), `mario-carvalho` (26), `mos-rio-2027` (24). Catalogue numbers by start date
  (MOS 2026-11-06, Desmolde 2026-11-07, Mario 2026-11-19). All `category: "sites"`.
- Copy only from each repo's docs, code and the live pages; nothing about results the repos don't
  record.
- Three new `ProjectVisualVariant`s in `project-visual.tsx`, same two-panel pattern:
  `wall` (MOS: paint layers + what the page promises), `curtain` (Desmolde: the ground's three
  materials + the three date phases), `forest` (Mario: the illustrator's rules + the care rules).
- Screenshots in `public/projects/<slug>/`, 1440 × 900, captured with headless Playwright from
  the live URLs (as for Transit Pulse).
- PT translations for every new string in `src/lib/i18n/pt.json`; `pnpm check:locales`.

Rejected: reusing `photography`/`portfolio` variants (schematics are per project); a walkthrough
video per project in this task (can follow; stills cover the case study and the Contra profile).

Not touched: `homepage/selected-work.tsx`; the three client repos (one observation reported
to Benito instead: the MOS pitch README asks for Vercel Deployment Protection, the deploy is open).

## 3. Why

They are the studio's most recent immersive work and are needed as portfolio links for Benito's
Contra profile. A case study on the studio site gives each one a stable page that explains the
work even when a client deploy changes or goes behind protection.

## 4. Affected files

| File | Change type | Notes |
|------|-------------|-------|
| `docs/tasks/TASK-add-mos-desmolde-mario.md` | new | this document |
| `public/projects/{mos-rio-2027,desmolde,mario-carvalho}/*.png` | new | screenshots |
| `src/lib/studio-data.ts` | edit | three variants in the type, three entries |
| `src/components/project-visual.tsx` | edit | three schematic blocks |
| `src/lib/i18n/pt.json` | edit | PT for every new string |
| `README.md` | edit | Work count, if listed |

## 5. Outcome (2026-11-30)

- Three entries live in `STUDIO_PROJECTS` (Desmolde 25, Mario Carvalho 26, MOS Rio 2027 24) with
  `wall`, `curtain` and `forest` schematics; 22 screenshots captured headless from the live URLs
  at 1440 × 900 (MOS: no archive photos; Mario: `?gota=mata`, review switch hidden; Desmolde: no
  frames centred on a person's face).
- 187 PT strings added; `/work` description now names festival and event sites (EN + PT).
- Verified: `tsc --noEmit`, `eslint`, `pnpm build`, and `check:locales` against a production
  server (60 rendered pages, all three cases in EN and PT); PT case pages screenshotted, no page
  errors.
- Unclaimed in copy because unverified: behaviour of the three sites without JavaScript.
- Reported, not changed: the MOS pitch is publicly reachable while its README asks for Vercel
  Deployment Protection; Mario's review deploy still defaults to the Orvalho scene.
