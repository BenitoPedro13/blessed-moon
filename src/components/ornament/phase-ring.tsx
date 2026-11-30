import type { CSSProperties, ReactNode } from "react";

/** The dark limb of a moon at fraction `lit` (0 new … 1 full), as a path over
 * a lit disc of radius r centred on the origin. Same geometry as MoonPhase. */
function litPath(lit: number, r: number) {
  const rx = Math.abs(1 - 2 * lit) * r;
  const sweep = lit > 0.5 ? 1 : 0;
  return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(2)} ${r} 0 0 ${sweep} 0 ${-r}Z`;
}

const PHASES = Array.from({ length: 12 }, (_, i) => {
  const lit = i <= 6 ? i / 6 : (12 - i) / 6;
  const deg = i * 30 - 90;
  const a = (deg * Math.PI) / 180;
  return { i, lit, x: +(Math.cos(a) * 78).toFixed(2), y: +(Math.sin(a) * 78).toFixed(2), waning: i > 6 };
});

/**
 * A moon inside a ring of its twelve phases, after the centrepiece of a
 * celestial book cover. The ring turns with `--stage-progress` when it sits
 * inside a ScrollStage. That is pure CSS and adds no frame-loop subscriber.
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
      <g style={{ transform: "rotate(calc(var(--stage-progress, 0) * 90deg))", transformOrigin: "center", transformBox: "fill-box" }}>
        <circle r="96" strokeWidth="0.6" strokeDasharray="1 5" strokeLinecap="round" />
        <circle r="90" strokeWidth="0.8" />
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
