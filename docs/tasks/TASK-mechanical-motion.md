# TASK: Mechanical motion: the site moves like a celestial machine

> Benito, 30 Nov 2026: *"for the whole motion of the website … something like Arcane, a movement with a feeling of something mechanic, like a machine."* This doc is the site-wide motion language for the Illuminated rebrand (`TASK-rebrand-illuminated.md`).

## Current scenario

Motion is generic UI motion:
- Opacity and scale fades driven by `--stage-progress`.
- `Reveal` slide-ups.
- A gliding sheen on the `Cartouche`.
- The frontispiece draw-in (`TASK-overture-plate.md`).

Everything eases softly. Nothing *works* like a mechanism, so the "precision" half of *Illuminated precision* has no motion of its own.

## Planned changes

### The language: an orrery, not a UI

In Piltover, art is driven by mechanism: brass, clockwork, escapements. Here the celestial art is the face, and a machine turns it. Five rules:

1. **Ratchet, never glide.** Anything scroll-driven that turns advances in discrete ticks.
   - **How:** the CSS `round(down, var(--stage-progress) * N, 1)` quantizes the progress the page already has, so it adds no JS and no new frame-loop subscriber.
   - **The tick:** a transition with escapement easing makes each tick land and rebound slightly, like a pawl dropping into a tooth.
2. **Gears mesh.** Parts that touch counter-rotate at their tooth ratio. A ring with 48 teeth driving one with 12 turns it at 4×, in the opposite direction.
3. **At rest, the machine still ticks.** Mechanisms tick seamlessly by one tooth pitch, so the animation loop is invisible because a gear one tooth on looks identical. Nothing else idles.
4. **Hard stops.** Reveals travel fast and stop on a stop with a 2–3% rebound (`--ease-machine`), like shutters, apertures and plates sliding home. No floaty ease-outs.
5. **Weight.** Heavy parts (the moon, plates) move slower and with less overshoot. Small parts (stars, pawls, teeth) are quick and snappy.

**Reduced motion:** no ticking and no idle loops. Only final states are shown, which is already the base style of every element.

### Tokens (`globals.css`)

| Token | Value | Use |
|---|---|---|
| `--ease-escapement` | `cubic-bezier(.34, 1.56, .5, 1)` | ticks, pawls, small parts |
| `--ease-machine` | `linear(0, .5 18%, .86 34%, 1.02 52%, .995 70%, 1)` | plates and shutters: fast travel, hard stop, small rebound |
| `--tick` | `0.42s` | one escapement step |

### First pieces

- **`PhaseRing` becomes an orrery.**
  - An outer **gear ring** (48 teeth) ticks one tooth every 1.6s at rest and ratchets with scroll.
  - The phase ring counter-rotates in quantized steps; the medallion holds still at the centre (the "dial").
- **`Cartouche`.** The hover stars take the escapement easing, and the sheen crosses on `--ease-machine`.
- **Later**, each in the unit of work that builds it:
  - Chapter transitions as mechanical shutters or irises.
  - Dividers as rack-and-pinion.
  - The moon's phase light advancing in ticks.
  - Opt-in mechanical click sounds through the existing sound provider.

**Rejected:** a JS physics/spring library for this. Escapement motion is a fixed, deterministic curve, so CSS reproduces it exactly. It also keeps the "one rAF loop" rule untouched.

## Why

- **It finishes the concept.** Motion becomes the engineering half of the concept, so the site's movement *is* the pitch ("art, engineered"). It answers Benito's Arcane reference without borrowing any Arcane asset.
- **It is cheap.** Ratcheting reuses the existing `--stage-progress`, and idle ticks are compositor-only transform animations.

## Affected files

| File | Change type | Notes |
|---|---|---|
| `src/app/globals.css` | edit | motion tokens, gear tick keyframes |
| `src/components/ornament/phase-ring.tsx` | edit | gear ring, quantized rotation |
| `src/app/globals.css` (`.cartouche`) | edit | escapement / machine easing |
| `docs/tasks/TASK-rebrand-illuminated.md` | edit | motion language added to the concept |
