/**
 * One phase of a waxing moon (lit limb on the right). `lit` is the
 * illuminated fraction, 0 = new, 1 = full. The terminator is an ellipse with
 * x-radius r·|1 − 2·lit|: it bulges toward the lit limb while the moon is a
 * crescent and away from it once gibbous, which is the SVG sweep flag.
 *
 * The flat counterpart of the homepage motif (the 3D moon's light orbiting),
 * used for process steps and as the no-WebGL fallback.
 */
export function MoonPhase({ lit, size = 44, className, label }: { lit: number; size?: number; className?: string; label?: string }) {
  const r = 20;
  const f = Math.min(1, Math.max(0, lit));
  const rx = Math.abs(1 - 2 * f) * r;
  const sweep = f > 0.5 ? 1 : 0;
  return (
    <svg viewBox="-22 -22 44 44" width={size} height={size} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <circle r={r} className="fill-royal" stroke="currentColor" strokeWidth="0.8" />
      {f > 0 && <path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${sweep} 0 ${-r}Z`} fill="currentColor" />}
    </svg>
  );
}
