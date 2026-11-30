import Image from "next/image";

const CORNERS = [
  [16, 16, 1, 1],
  [284, 16, -1, 1],
  [16, 444, 1, -1],
  [284, 444, -1, -1],
] as const;

/** The arch window, in plate units (viewBox 300×460): x 40–260, top 64, foot 334. */
const ARCH = "M40 334V174A110 110 0 0 1 260 174V334Z";
const ARCH_INNER = "M48 334V174A102 102 0 0 1 252 174V334";
/** The same arch as a mask over the window's own box (220×270), so a raster
 * can be clipped to it at any plate size. The box never changes aspect. */
const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 270" preserveAspectRatio="none"><path d="M0 270V110A110 110 0 0 1 220 110V270Z"/></svg>')}")`;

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
  className = "w-[240px] sm:w-[260px]",
}: {
  numeral: string;
  title: string;
  material?: string;
  footer?: string;
  /** Cover for the arch window; `position` is its focal point (object-position). */
  image?: { src: string; position?: string; sizes?: string };
  className?: string;
}) {
  return (
    <div className={`@container relative aspect-[300/460] shrink-0 text-primary ${className}`}>
      {/* the card itself: night with a faint royal wash, so nothing painted runs under its type */}
      <div aria-hidden="true" className="absolute bg-[radial-gradient(120%_70%_at_50%_30%,color-mix(in_oklch,var(--royal)_80%,var(--background)),var(--background)_75%)] shadow-[0_18px_40px_-18px_rgba(2,4,14,0.9)]" style={{ inset: "1.74% 2.67%" }} />
      {image && (
        <div aria-hidden="true" className="absolute" style={{ left: "13.33%", top: "13.91%", width: "73.34%", height: "58.7%", maskImage: ARCH_MASK, WebkitMaskImage: ARCH_MASK, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}>
          <Image src={image.src} alt="" fill sizes={image.sizes ?? "260px"} className="tarot-art object-cover" style={{ objectPosition: image.position ?? "50% 50%" }} />
          {/* the foot of the window dissolves into the card, like ink into paper */}
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-background/85" />
        </div>
      )}
      <svg viewBox="0 0 300 460" className="absolute inset-0 size-full" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="8" y="8" width="284" height="444" />
        <rect x="16" y="16" width="268" height="428" strokeWidth="0.6" />
        {!image && <path d={ARCH} className="fill-royal/55" stroke="none" />}
        <path d={ARCH} strokeWidth="1.1" />
        <path d={ARCH_INNER} strokeWidth="0.5" />
        {CORNERS.map(([x, y, sx, sy]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y + sy * 26}A26 26 0 0 ${sx * sy > 0 ? 0 : 1} ${x + sx * 26} ${y}`} strokeWidth="0.8" />
        ))}
        {/* top band: rules flanking the numeral */}
        <path d="M40 40H112M188 40H260" strokeWidth="0.7" />
        <circle cx="40" cy="40" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="260" cy="40" r="1.5" fill="currentColor" stroke="none" />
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
