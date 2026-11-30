import type { CSSProperties } from "react";

/** The lit part of a waxing moon of radius r at fraction `lit` (0 new … 1
 * full), lit limb on the right. Same geometry as MoonPhase. */
export function litPath(lit: number, r: number) {
  const f = Math.min(1, Math.max(0, lit));
  const rx = Math.abs(1 - 2 * f) * r;
  const sweep = f > 0.5 ? 1 : 0;
  return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(2)} ${r} 0 0 ${sweep} 0 ${-r}Z`;
}

/** The seven stations of the homepage's waxing moon, new → full. */
export const PHASE_STATIONS = [0, 0.18, 0.34, 0.5, 0.68, 0.84, 1] as const;

const GAP = 44;
const X0 = 160 - GAP * 3;
/** Rack teeth under the hairline, a tenth of a station apart, so the carriage
 * visibly steps along them. */
const RACK = (() => {
  let d = "";
  for (let x = X0 - 10; x <= X0 + GAP * 6 + 10; x += GAP / 10) d += `M${x.toFixed(1)} 21.5V24.5`;
  return d;
})();

/**
 * A moon-phase rule, after the phase rows on the celestial slide system and
 * the moth tarot card: seven small moons from new to full on a toothed rack,
 * and a carriage (ring, pawl, the moon at this station's phase, in foil) that
 * rides it. Down the homepage the carriage walks right and fills: the waxing
 * motif, legible on every plate.
 *
 * Inside a chapter the carriage arrives mechanically: it starts on the
 * previous station showing the previous phase and steps along the rack as
 * the plate assembles (`--carry`, 1 → 0, set in globals.css off the chapter's
 * assembly step). Without it (no JS, flow, reduced motion) it simply sits on
 * its station. `current` is a station index.
 */
export function PhaseRule({ current, className = "w-72" }: { current: number; className?: string }) {
  const prev = Math.max(0, current - 1);
  return (
    <svg viewBox="0 0 320 40" aria-hidden="true" className={`overflow-visible text-primary ${className}`} fill="none" stroke="currentColor">
      <path d={`M2 20H318`} strokeWidth="0.6" />
      <path d={RACK} strokeWidth="0.5" opacity="0.7" />
      <circle cx="2" cy="20" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="318" cy="20" r="1.6" fill="currentColor" stroke="none" />
      {PHASE_STATIONS.map((lit, i) => (
        <g key={i} transform={`translate(${X0 + GAP * i} 20)`}>
          <circle r="5" className="fill-background" strokeWidth="0.7" opacity="0.75" />
          {lit > 0 && <path d={litPath(lit, 5)} fill="currentColor" stroke="none" opacity={i < current ? 0.75 : 0.4} />}
        </g>
      ))}
      <g transform={`translate(${X0 + GAP * current} 20)`}>
        <g className="rack-carriage" style={{ "--gap": `${(current - prev) * GAP}px` } as CSSProperties}>
          <circle r="15.5" className="fill-background" strokeWidth="0.6" />
          <circle r="11" className="fill-background" strokeWidth="0.9" />
          {/* the pawl that rides the rack */}
          <path d="M-3.2 15.5 0 19.5 3.2 15.5" strokeWidth="0.8" strokeLinejoin="round" />
          {PHASE_STATIONS[prev] > 0 && <path className="rack-lit-prev" d={litPath(PHASE_STATIONS[prev], 11)} fill="currentColor" stroke="none" />}
          <path className="rack-lit-cur" d={litPath(PHASE_STATIONS[current], 11)} fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  );
}
