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

/**
 * A moon-phase rule, after the phase rows on the celestial slide system and
 * the moth tarot card: seven moons from new to full on a hairline, with the
 * current station drawn large and lit in foil, the others small and outlined.
 * Down the homepage the large moon walks right and fills: the waxing motif,
 * legible on every plate. Static SVG; `current` is a station index.
 */
export function PhaseRule({ current, className = "w-72" }: { current: number; className?: string }) {
  const gap = 44;
  const x0 = 160 - gap * 3;
  return (
    <svg viewBox="0 0 320 40" aria-hidden="true" className={`text-primary ${className}`} fill="none" stroke="currentColor">
      <path d={`M2 20H${x0 - 12}M${x0 + gap * 6 + 12} 20H318`} strokeWidth="0.8" />
      <circle cx="2" cy="20" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="318" cy="20" r="1.6" fill="currentColor" stroke="none" />
      {PHASE_STATIONS.map((lit, i) => {
        const here = i === current;
        const r = here ? 11 : 5;
        const x = x0 + gap * i;
        return (
          <g key={i} transform={`translate(${x} 20)`}>
            {i > 0 && <path d={`M${-gap + (i - 1 === current ? 14 : 8)} 0H${-(here ? 14 : 8)}`} strokeWidth="0.5" strokeDasharray="0.6 2.6" strokeLinecap="round" />}
            {here && <circle r="15.5" strokeWidth="0.6" />}
            <circle r={r} className="fill-background" strokeWidth={here ? 0.9 : 0.7} opacity={here ? 1 : 0.7} />
            {lit > 0 && <path d={litPath(lit, r)} fill="currentColor" stroke="none" opacity={here ? 1 : i < current ? 0.75 : 0.4} />}
          </g>
        );
      })}
    </svg>
  );
}
