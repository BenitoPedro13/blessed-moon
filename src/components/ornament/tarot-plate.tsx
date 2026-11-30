import Image from "next/image";

import { PlateVideo } from "./plate-video";

const CORNERS = [
  [16, 16, 1, 1],
  [284, 16, -1, 1],
  [16, 444, 1, -1],
  [284, 444, -1, -1],
] as const;

/**
 * Window shapes, in plate units (viewBox 300×460): the window box is x 40–260,
 * top 64, foot 334. Each is the open outline (no foot), so the same path gives
 * the outer rule (closed along the foot), the inner rule (scaled about the
 * foot's centre) and the image mask (shifted into the box's own 220×270).
 */
const WINDOWS = {
  /** round arch */
  round: "M40 334V174A110 110 0 0 1 260 174V334",
  /** pointed (lancet) arch: two arcs meeting at the apex */
  pointed: "M40 334V190A196 196 0 0 1 150 64A196 196 0 0 1 260 190V334",
  /** ogee: convex shoulders reversing into a pointed finial */
  ogee: "M40 334V196C40 130 132 136 150 64C168 136 260 130 260 196V334",
  /** porthole: a full round window, no shaft */
  porthole: "M150 304A108 108 0 1 1 150 88A108 108 0 1 1 150 304",
} as const;
export type TarotWindow = keyof typeof WINDOWS;

const closed = (w: TarotWindow) => `${WINDOWS[w]}Z`;
/** The inner rule scales about the foot (arches) or the centre (the porthole). */
const innerOrigin = (w: TarotWindow) => (w === "porthole" ? "150 196" : "150 334");
const maskOf = (w: TarotWindow) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 64 220 270" preserveAspectRatio="none"><path d="${closed(w)}"/></svg>`)}")`;

/** Small engraved glyphs that flank the numeral, one per card. Drawn at ~14 units, centred on the origin. */
const GLYPHS = {
  /** a crescent */
  crescent: <path d="M0 -7A7 7 0 0 1 0 7A3.6 7 0 0 0 0 -7Z" fill="currentColor" stroke="none" />,
  /** a scrap of torn paper */
  tear: <path d="M-6 6V-2L-4 -5L-2 -2L0 -6L2 -3L4 -5L6 -1V6Z" fill="currentColor" stroke="none" />,
  /** a stroke of spray with drips */
  drips: <path d="M-7 -6H7V-1C7 1 5 1 5 -1V2C5 4 3 4 3 2V-1C3 0 1 0 1 -1V5C1 7.5 -1.5 7.5 -1.5 5V-1C-1.5 0 -3.5 0 -3.5 -1V1C-3.5 3 -5.5 3 -5.5 1V-1C-5.5 0 -7 0 -7 -1Z" fill="currentColor" stroke="none" />,
  /** a leaf with its midrib */
  leaf: (
    <>
      <path d="M0 -7.5C5.5 -4 5.5 3.5 0 7.5C-5.5 3.5 -5.5 -4 0 -7.5Z" fill="currentColor" stroke="none" />
      <path d="M0 -5.5V6" className="stroke-background" strokeWidth="0.9" />
    </>
  ),
} as const;
export type TarotGlyph = keyof typeof GLYPHS;

/** Rays rising from the title band's lunette. */
const LUNETTE_RAYS = Array.from({ length: 9 }, (_, i) => {
  const a = Math.PI + ((i + 1) / 10) * Math.PI;
  return `M${(150 + Math.cos(a) * 20).toFixed(1)} ${(352 + Math.sin(a) * 20).toFixed(1)}L${(150 + Math.cos(a) * 27).toFixed(1)} ${(352 + Math.sin(a) * 27).toFixed(1)}`;
}).join("");

/**
 * Tarot-card plate, after the moth card and the Deco arch cards in the refs:
 * night body with a double rule and corner arcs, the Roman numeral in the top
 * band, an arch-topped window (a project's own image, or a small starfield),
 * a lunette with rays, then the title band with the material and a footer.
 *
 * Fixed 300:460 aspect so the arch never distorts; the parent sets the width.
 * Static: interaction (the plate as a link) belongs to the caller.
 */
export function TarotPlate({
  numeral,
  title,
  material,
  footer,
  image,
  shape = "round",
  tint,
  glyph,
  className = "w-[240px] sm:w-[260px]",
}: {
  numeral: string;
  title: string;
  material?: string;
  footer?: string;
  /** Cover for the arch window; `position` is its focal point (object-position);
   * `video`, a short loop of the live site played over it while on screen. */
  image?: { src: string; position?: string; sizes?: string; video?: string };
  /** The window's shape, so a spread never repeats one card four times. */
  shape?: TarotWindow;
  /** The card's wash, a colour from the project's own world (defaults to the site's royal). */
  tint?: string;
  /** A glyph either side of the numeral. */
  glyph?: TarotGlyph;
  className?: string;
}) {
  const mask = maskOf(shape);
  const wash = tint ?? "var(--royal)";
  return (
    <div className={`@container relative aspect-[300/460] shrink-0 text-primary ${className}`}>
      {/* the card itself: night with a faint royal wash, so nothing painted runs under its type */}
      <div aria-hidden="true" className="absolute shadow-[0_18px_40px_-18px_rgba(2,4,14,0.9)]" style={{ inset: "1.74% 2.67%", background: `radial-gradient(120% 70% at 50% 30%, color-mix(in oklch, ${wash} 80%, var(--background)), var(--background) 75%)` }} />
      {image && (
        <div aria-hidden="true" className="absolute" style={{ left: "13.33%", top: "13.91%", width: "73.34%", height: "58.7%", maskImage: mask, WebkitMaskImage: mask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}>
          <Image src={image.src} alt="" fill sizes={image.sizes ?? "260px"} className="tarot-art object-cover" style={{ objectPosition: image.position ?? "50% 50%" }} />
          {image.video && <PlateVideo src={image.video} className="tarot-art absolute inset-0 size-full object-cover" style={{ objectPosition: image.position ?? "50% 50%" }} />}
          {/* the foot of the window dissolves into the card, like ink into paper */}
          <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: `linear-gradient(to bottom, transparent, color-mix(in oklch, ${wash} 30%, var(--background)) 92%)` }} />
        </div>
      )}
      <svg viewBox="0 0 300 460" className="absolute inset-0 size-full" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="8" y="8" width="284" height="444" />
        <rect x="16" y="16" width="268" height="428" strokeWidth="0.6" />
        {!image && <path d={closed(shape)} className="fill-royal/55" stroke="none" />}
        <path d={closed(shape)} strokeWidth="1.1" />
        <path d={WINDOWS[shape]} strokeWidth="0.5" transform={`translate(${innerOrigin(shape)}) scale(0.93) translate(${innerOrigin(shape).replace(/(\d+)/g, "-$1")})`} opacity="0.8" />
        {CORNERS.map(([x, y, sx, sy]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y + sy * 26}A26 26 0 0 ${sx * sy > 0 ? 0 : 1} ${x + sx * 26} ${y}`} strokeWidth="0.8" />
        ))}
        {/* top band: rules flanking the numeral */}
        <path d={glyph ? "M66 40H112M188 40H234" : "M40 40H112M188 40H260"} strokeWidth="0.7" />
        {glyph ? (
          <>
            <g transform="translate(52 40) scale(1.35)">{GLYPHS[glyph]}</g>
            <g transform="translate(248 40) scale(-1.35 1.35)">{GLYPHS[glyph]}</g>
          </>
        ) : (
          <>
            <circle cx="40" cy="40" r="1.5" fill="currentColor" stroke="none" />
            <circle cx="260" cy="40" r="1.5" fill="currentColor" stroke="none" />
          </>
        )}
        {/* lunette and rays at the foot of the window */}
        <path d="M130 334A20 20 0 0 1 170 334" className="fill-background" strokeWidth="0.9" />
        <path d="M137 334A13 13 0 0 1 163 334Z" fill="currentColor" stroke="none" />
        <path d={LUNETTE_RAYS} strokeWidth="0.8" transform="translate(0 -18)" />
        {/* title band */}
        <path d="M30 404H270M30 438H270" strokeWidth="0.6" />
        <path d="M150 399 155 404 150 409 145 404Z" className="fill-background" strokeWidth="0.8" />
        {!image && (
          <g fill="currentColor" stroke="none">
            <path d="M150 150C150.6 158 152 159.4 160 160 152 160.6 150.6 162 150 170 149.4 162 148 160.6 140 160 148 159.4 149.4 158 150 150Z" />
            <circle cx="104" cy="200" r="1.4" />
            <circle cx="200" cy="180" r="1.1" />
            <circle cx="186" cy="260" r="1.4" />
            <circle cx="96" cy="290" r="1" />
          </g>
        )}
      </svg>
      {/* type scales with the card (container units), floored for legibility */}
      <p className="absolute inset-x-0 top-[5.5%] text-center font-display text-[max(1rem,7.4cqw)] leading-none tracking-[0.08em] text-gold-sheen">{numeral}</p>
      <p className="absolute inset-x-0 top-[75.6%] px-[10%] text-center font-display text-[max(1.05rem,8cqw)] leading-tight text-foreground italic">{title}</p>
      {(material || footer) && (
        <p className="absolute inset-x-0 top-[89.5%] text-center font-caps text-[max(10.5px,3.9cqw)] font-semibold tracking-[0.18em] text-primary uppercase">{material ?? footer}</p>
      )}
    </div>
  );
}
