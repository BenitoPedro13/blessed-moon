import type { CSSProperties } from "react";

/** Polar helper: a point `r` from (cx, cy) at `deg` degrees (0 = east, clockwise, SVG space). */
function at(cx: number, cy: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)] as const;
}

/** A set of rays as one path: from r0 to alternating long/short lengths. */
function rays(cx: number, cy: number, from: number, to: number, count: number, r0: number, long: number, short: number) {
  let d = "";
  const dots: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    const deg = from + ((to - from) * i) / (count - 1);
    const r1 = i % 2 === 0 ? long : short;
    const [x0, y0] = at(cx, cy, r0, deg);
    const [x1, y1] = at(cx, cy, r1, deg);
    d += `M${x0} ${y0}L${x1} ${y1}`;
    if (i % 2 === 0) dots.push(at(cx, cy, r1 + 4, deg) as [number, number]);
  }
  return { d, dots };
}

// Precomputed once at module scope: the geometry never changes.
const FAN = rays(14, 14, 12, 78, 11, 36, 118, 74);
const SUNRISE = rays(130, 96, 192, 348, 15, 50, 92, 68);
const CREST_SUN = rays(160, 30, 0, 330, 12, 8, 13, 11);

/** Top-left corner: a quarter sunburst fanning in from the corner, two arcs
 * and a foil boss. The other three are this drawing mirrored in CSS. */
function CornerFan({ style, className }: { style?: CSSProperties; className: string }) {
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true" className={`frontis-draw absolute size-24 text-primary sm:size-36 ${className}`} style={style} fill="none" stroke="currentColor">
      <path pathLength={1} d={FAN.d} strokeWidth="0.75" />
      <path pathLength={1} d="M14 44A30 30 0 0 0 44 14" strokeWidth="1" />
      <path pathLength={1} d="M14 34A20 20 0 0 0 34 14" strokeWidth="0.6" />
      {FAN.dots.map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="currentColor" stroke="none" />
      ))}
      <circle cx="14" cy="14" r="4.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * The hero's foil frame, after a gold-foil book cover: two hairline rules,
 * sunburst fans in the corners, a Deco bracket with a small sun at the top,
 * crescent medallions on the sides, and a rising sun at the foot that doubles
 * as the scroll cue.
 *
 * Nothing is stretched. The rules are CSS borders and every ornament is a
 * fixed-size SVG pinned to an edge, so the frame holds at any aspect ratio.
 * The draw-in only supplies an earlier, undrawn state (`.frontis-draw` in
 * globals.css). A browser or a reduced-motion user that skips it gets the
 * finished frame.
 */
export function FrontispieceFrame({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <span className="absolute inset-0 border border-primary/45" />
      <span className="absolute inset-2.5 border border-primary/25" />

      <CornerFan className="top-0 left-0" />
      <CornerFan className="top-0 right-0" style={{ transform: "scaleX(-1)" }} />
      <CornerFan className="bottom-0 left-0" style={{ transform: "scaleY(-1)" }} />
      <CornerFan className="right-0 bottom-0" style={{ transform: "scale(-1)" }} />

      {/* crest: a Deco bracket dipping from the top rule, holding a small sun */}
      <svg viewBox="0 0 320 52" className="frontis-draw absolute -top-px left-1/2 w-56 -translate-x-1/2 text-primary sm:w-80" fill="none" stroke="currentColor">
        <path pathLength={1} d="M0 1H96C122 1 124 20 160 20C196 20 198 1 224 1H320" strokeWidth="1" />
        <path pathLength={1} d="M40 10.5H98C116 10.5 122 29 160 29C198 29 204 10.5 222 10.5H280" strokeWidth="0.6" />
        <path pathLength={1} d={CREST_SUN.d} strokeWidth="0.8" transform="translate(0 12)" />
        <circle cx="160" cy="42" r="5" fill="currentColor" stroke="none" />
        <circle cx="34" cy="10.5" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="286" cy="10.5" r="1.6" fill="currentColor" stroke="none" />
      </svg>

      {/* side medallions: a crescent inside a ring, sitting on each side rule */}
      {(["left", "right"] as const).map((side) => (
        <svg
          key={side}
          viewBox="0 0 48 48"
          className={`frontis-draw absolute top-1/2 hidden size-11 -translate-y-1/2 text-primary sm:block ${side === "left" ? "-left-[22px]" : "-right-[22px] -scale-x-100"}`}
          fill="none"
          stroke="currentColor"
        >
          <circle cx="24" cy="24" r="21" className="fill-background" strokeWidth="0.9" />
          <circle cx="24" cy="24" r="16.5" strokeWidth="0.5" />
          <path d="M28 13A11 11 0 1 0 28 35A8.5 11 0 1 1 28 13Z" fill="currentColor" stroke="none" />
        </svg>
      ))}

      {/* foot: a sun rising out of the bottom rule */}
      <svg viewBox="0 0 260 98" className="frontis-draw absolute -bottom-px left-1/2 w-52 -translate-x-1/2 text-primary sm:w-64" fill="none" stroke="currentColor">
        <path pathLength={1} d={SUNRISE.d} strokeWidth="0.75" />
        <path pathLength={1} d="M88 97A42 42 0 0 1 172 97" strokeWidth="1" />
        <path pathLength={1} d="M98 97A32 32 0 0 1 162 97" strokeWidth="0.6" />
        <path d="M108 97A22 22 0 0 1 152 97Z" fill="currentColor" stroke="none" />
        {SUNRISE.dots.map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill="currentColor" stroke="none" />
        ))}
      </svg>
    </div>
  );
}
