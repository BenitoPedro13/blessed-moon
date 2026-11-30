import type { CSSProperties, ReactNode } from "react";

/** The dark limb of a moon at fraction `lit` (0 new … 1 full), as a path over
 * a lit disc of radius r centred on the origin. Same geometry as MoonPhase. */
function litPath(lit: number, r: number) {
  const rx = Math.abs(1 - 2 * lit) * r;
  const sweep = lit > 0.5 ? 1 : 0;
  return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(2)} ${r} 0 0 ${sweep} 0 ${-r}Z`;
}

/** 48 trapezoid teeth between the root circle (r 92.5) and the tips (r 99):
 * one path, built once. Tooth pitch is 7.5°, which is what lets the idle tick
 * loop seamlessly (globals.css `.orrery-idle`). */
export const GEAR = (() => {
  const teeth = 48, root = 92.5, tip = 99, pitch = (Math.PI * 2) / teeth;
  const pt = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch;
    d += `${i ? "L" : "M"}${pt(root, a)}L${pt(tip, a + pitch * 0.18)}L${pt(tip, a + pitch * 0.42)}L${pt(root, a + pitch * 0.6)}`;
  }
  return d + "Z";
})();

const PHASES = Array.from({ length: 12 }, (_, i) => {
  const lit = i <= 6 ? i / 6 : (12 - i) / 6;
  const deg = i * 30 - 90;
  const a = (deg * Math.PI) / 180;
  return { i, lit, x: +(Math.cos(a) * 75).toFixed(2), y: +(Math.sin(a) * 75).toFixed(2), waning: i > 6 };
});

/**
 * A moon inside a ring of its twelve phases, after the centrepiece of a
 * celestial book cover, set inside a toothed gear: an orrery. It ratchets with
 * `--stage-progress` inside a ScrollStage and ticks at rest. That is pure CSS
 * and adds no frame-loop subscriber.
 */
export function PhaseRing({
  className = "w-36",
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  /** An emblem for the centre (e.g. the engraved medallion). Omit for the drawn crescent. */
  children?: ReactNode;
}) {
  const ring = (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" className={children ? "absolute inset-0 size-full text-primary" : `text-primary ${className}`} style={children ? undefined : style} fill="none" stroke="currentColor">
      {/* The orrery (TASK-mechanical-motion.md): the gear ratchets one tooth
          per 1/24 of the stage's progress and ticks at rest; the phase ring
          counter-rotates in heavier steps. All CSS, keyed off --stage-progress. */}
      <g className="orrery-gear">
        <g className="orrery-idle">
          <path d={GEAR} className="fill-royal/70" strokeWidth="0.7" strokeLinejoin="round" />
          <circle r="87" strokeWidth="0.5" strokeDasharray="0.6 2.4" strokeLinecap="round" />
        </g>
      </g>
      <g className="orrery-phases">
        <circle r="84" strokeWidth="0.8" />
        <circle r="66" strokeWidth="0.8" />
        {PHASES.map(({ i, lit, x, y, waning }) => (
          <g key={i} transform={`translate(${x} ${y})${waning ? " scale(-1 1)" : ""}`}>
            <circle r="7" className="fill-royal" strokeWidth="0.6" />
            {lit > 0 && <path d={litPath(lit, 7)} fill="currentColor" stroke="none" />}
          </g>
        ))}
      </g>
      {!children && <Centre />}
    </svg>
  );
  if (!children) return ring;
  return (
    <div className={`relative aspect-square ${className}`} style={style}>
      {ring}
      <div className="absolute inset-[19%] flex items-center justify-center">{children}</div>
    </div>
  );
}

/** The drawn crescent at the centre, with a quiet face of stars. */
function Centre() {
  return (
    <g>
      <circle r="58" strokeWidth="0.5" strokeDasharray="0.5 3" strokeLinecap="round" />
      <path d="M14 -44A46 46 0 1 0 14 44A36 46 0 1 1 14 -44Z" fill="currentColor" stroke="none" />
      <path d="M24 -10 26 -4 32 -2 26 0 24 6 22 0 16 -2 22 -4Z" fill="currentColor" stroke="none" />
      <circle cx="36" cy="18" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="30" cy="-24" r="1.2" fill="currentColor" stroke="none" />
    </g>
  );
}
