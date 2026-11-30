# Illuminated: information architecture and copy (draft for approval)

> Status: **draft, 30 Nov 2026**. This copy is not built until Benito approves it. Where there are options, pick one or rewrite it. Strike-through or comment in place is fine.
>
> Rules carried over:
> - **Voice:** measured, clear, confident without volume. It is now *an artist who engineers*, where it used to be *an engineer with taste*.
> - **No invented claims:** no testimonials, invented results or client counts. Facts come from `studio-data.ts`.
> - **Values chips stay word for word:** Clarity, Craft, Integrity, Quiet confidence, Long-term thinking, Respect for attention and time.
> - **Solo-studio framing:** Benito alone; the two disciplines are not two people.
> - **Translation:** the Portuguese (`pt.json`) is translated after approval, not drafted here.

---

## Nav

- Wordmark: **Blessed Moon** in the display serif. The underscore in `Blessed_Moon` was terminal voice and is dropped.
- Links: **Work** · **What I make** (anchor `/#make`) · **About**
- CTA (gold): **Commission a piece**. Alternatives: *Begin a commission* / *Start a project*.
- The language switch stays as it is.

## 0 · Frontispiece (first visit only)

The plate opens. A colophon replaces the fastfetch facts. Every line must stay true, so the values below are filled from the real build:

```
BLESSED MOON
a studio for art on the web
—
Set in      <display face> & <text face>
Inks        night #0B1024 · gold #D9B56A · parchment #F2EADB
Moon        <painted | engraved>, rendered live off the main thread
Made in     Rio de Janeiro, 2026
—
scroll to enter
```

> Keep the scroll-to-enter gate and its keyboard and button equivalents. The button reads **Enter**.

## 1 · Overture (hero)

**Headline, choose one:**
1. **Art, engineered for the web.** (recommended: says both halves, in order of importance)
2. **Websites, made — not just built.**
3. **The web, illuminated.**
4. **Clarity, made beautiful.** (the bridge from the old line)

**Line under it:**
> Art direction, illustration-led design and engineering in one hand: sites people remember, built to keep working long after launch.

**CTAs:** **Commission a piece** (gold) · **See the work**

## 2 · Manifesto

Eyebrow: **I · Manifesto**

> Most of the web is assembled.
> Some of it is made: a world with its own light, its own material, its own reason to be remembered.
> I make those, and I engineer them so the wonder doesn't cost speed, access or a working site.

Two disciplines, set as a sun-and-moon pair:
- **The art:** art direction, illustration-led identity, motion, the scene a brand lives in.
- **The engineering:** architecture, performance, accessibility, and a CMS the client can run.

Closing line: **Two disciplines, one hand.** → link *About the studio*

## 3 · The Work (the main argument)

Eyebrow: **II · The Work**
Heading: **Worlds, not templates.** (alt: *Each site, its own material.*)
Intro: *Every project starts by finding what the site is made of: paint, paper, plaster, a forest.*

Plates, in order. The captions are the existing `tagline` fields, unchanged:

| Plate | Project | Material (new, one or two words) | Tagline (existing) |
|---|---|---|---|
| I | Lunares | paint | A photographer's world, painted into motion before the first photograph |
| II | Desmolde | paper & tear | An independent fashion movement's site and event platform, on a ground of paper, paint and stage curtain |
| III | MOS Rio 2027 | plaster & spray | A festival site proposal where the page is a plaster wall, painted live in spray as you scroll |
| IV | Mario Carvalho | ink & forest | A psychologist's site that stays calm: a drawn Atlantic forest around words that are hard to say |
| V | ART'hur | a single scene | A portfolio built as one authored scene, not a scrolling page |

Link: **All work →**. It includes the systems and data work: Transit Pulse, Plexus, Reelcast…

> Question for Benito: are ART'hur and Oishi art-led enough for plate V, or should plate V be an engineering piece (e.g. Transit Pulse) to show range?

## 4 · What I make (`#make`)

Eyebrow: **III · What I make**
Heading: **Four kinds of commission.**

| Commission | One line | Covers (today's service cards) |
|---|---|---|
| **Living websites** | Art-directed sites with their own world: motion, illustration, sound where it earns it. | Websites · Landing Pages |
| **Brand worlds** | An identity that moves: mark, type, palette, voice, and the scene they live in. | Branding · Design Systems |
| **Interactive pieces** | Campaigns, event platforms, pitches and installations: the web as a stage. | (new framing of existing work: MOS Rio pitch, Desmolde invitation) |
| **The engineering underneath** | Web apps, dashboards, e-commerce and mobile, built so the art is fast, accessible and maintainable. | Web Apps · Dashboards · E-Commerces · Mobile Apps |

Side link (kept): **Social media strategy →** `/services/social-media`

## 5 · Process

Eyebrow: **IV · Process**
Heading: **From new moon to full.**

| Phase | Step | Line |
|---|---|---|
| ● new | **Listen** | Understand the people, the offer and what the site must make true. |
| ◐ crescent | **Find the material** | Choose what the world is made of, and prove it in a working study, not a moodboard. |
| ◑ half | **Build in reviewable slices** | Every week something you can open, judge and change. |
| ○ full | **Launch and keep it alive** | Ship, measure, and stay to look after it. |

> Condensed from today's four steps. "Find the material" replaces "Design the system, then the screen", and is what lunares, desmolde and mario actually did.

## 6 · Engagements

Eyebrow: **V · Engagements**
Heading: **One scope, agreed before the work begins.**
Tiers, unchanged names:
- Landing Page / Website
- Web App / Dashboard
- Full product build
- Social Media Strategy →

Note: *Every commission is quoted on a call. No rate card, because no two worlds cost the same.*

## 7 · Commission (closing)

Heading: **Bring me the brief. I'll bring the world.** (alt: *Let's make something worth remembering.*)
Line: *Tell me what you're making and who it's for. I read every enquiry and reply personally.*
CTA: **Commission a piece** (gold) · the email shown as plain text

---

## /work

- Eyebrow: **The Work**
- Heading: **Every site, its own world.**
- Intro: *Art-led sites first; the systems and data work after, built with the same care.*
- Filter labels unchanged.
- Card: Roman numeral · title · material · year.
- The phrase "systems, still running." is dropped (TUI voice).

## /work/[slug]

The structure follows the existing data. Section labels change:

| Today | Becomes |
|---|---|
| Phases | **How it was made** |
| Features | **What it does** |
| Problems | **What it took** |

Closing card: **Next plate →** (keeps the `next →` chain)

## /about

- Eyebrow: **About**
- Heading: **Two disciplines, one hand.**
- Lead: *Blessed Moon is Benito Pedro Xavier's studio. The person who imagines the world is the person who builds it: art direction, design and engineering, without hand-offs between them.*
- The pillars are kept, with new titles:
  - A: **The art**, covering strategy, art direction, identity and content.
  - B: **The engineering**, covering architecture, full-stack and delivery.
  - The pillar paragraphs are kept, lightly retitled only.
- Values: **The six the work is checked against.** The chips are unchanged.

## /contact (Commission)

- Eyebrow: **Commission**
- Heading: **Tell me what you're making.**
- Lead: *Who it's for, what it should feel like, and what needs to be true when it launches. I review every brief and reply personally.*
- Form labels unchanged. Submit button: **Send the brief**.
- The "Calendar not live yet" and "Agency inbox provisioning" status panels stay *only* if they are still true. Otherwise remove them.

## Microcopy retired

`next transmission`, `ready`, `live` (as status), `B / S / M`, `CODE / 26`, `AGENCY CHANNEL`, `PROJECT ENQUIRY`, `SCHEDULING` (as mono status headers), `Blessed_Moon`.

## Metadata

- Title template: `%s · Blessed Moon`
- Default description: *Blessed Moon is Benito Pedro Xavier's studio for art on the web: art-directed, illustration-led websites, engineered to last.*

---

## Open questions

1. Headline choice (section 1).
2. Plate V: ART'hur, Oishi, or an engineering piece for range?
3. CTA verb: *Commission a piece* vs *Start a project*. "Commission" sells art. It may read as precious to a product founder.
4. Keep or drop the scheduling / inbox status panels on `/contact`?
