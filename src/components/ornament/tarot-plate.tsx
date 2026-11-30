const CORNERS = [
  [16, 16, 1, 1],
  [284, 16, -1, 1],
  [16, 444, 1, -1],
  [284, 444, -1, -1],
] as const;

/**
 * Tarot-card plate: double rule, an arch-topped window, corner knots, a crest
 * and a title band, after the moth card and the Deco arch cards in the refs.
 * Fixed 300:460 aspect so the arch never distorts; the parent sets the width.
 * The arch window holds a small starfield; an image slot arrives with the
 * /work cards in Phase 4, when there is a real image to clip.
 */
export function TarotPlate({
  numeral,
  title,
  material,
  footer,
  className = "w-[240px] sm:w-[260px]",
}: {
  numeral: string;
  title: string;
  material?: string;
  footer?: string;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[300/460] shrink-0 text-primary ${className}`}>
      <svg viewBox="0 0 300 460" className="absolute inset-0 size-full" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="8" y="8" width="284" height="444" />
        <rect x="16" y="16" width="268" height="428" strokeWidth="0.6" />
        <path d="M44 372V150A106 106 0 0 1 256 150V372Z" className="fill-royal/55" />
        <path d="M52 364V152A98 98 0 0 1 248 152V364Z" strokeWidth="0.5" />
        <path d="M30 392H270M30 428H270M30 392V428M270 392V428" />
        {CORNERS.map(([x, y, sx, sy]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y + sy * 26}A26 26 0 0 ${sx * sy > 0 ? 0 : 1} ${x + sx * 26} ${y}`} strokeWidth="0.8" />
        ))}
        <path d="M150 30 158 40 150 50 142 40Z" fill="currentColor" />
        <path d="M110 40H136M164 40H190" />
        <path d="M128 372A22 22 0 0 1 172 372" />
        {Array.from({ length: 9 }, (_, i) => {
          const a = Math.PI + ((i + 1) / 10) * Math.PI;
          return <path key={i} d={`M${(150 + Math.cos(a) * 26).toFixed(1)} ${(372 + Math.sin(a) * 26).toFixed(1)}L${(150 + Math.cos(a) * 36).toFixed(1)} ${(372 + Math.sin(a) * 36).toFixed(1)}`} strokeWidth="0.8" />;
        })}
        <g fill="currentColor" stroke="none">
            <path d="M150 112C150.6 120 152 121.4 160 122 152 122.6 150.6 124 150 132 149.4 124 148 122.6 140 122 148 121.4 149.4 120 150 112Z" />
            <circle cx="104" cy="170" r="1.4" />
            <circle cx="200" cy="150" r="1.1" />
            <circle cx="186" cy="230" r="1.4" />
            <circle cx="96" cy="260" r="1" />
        </g>
      </svg>
      <p className="absolute inset-x-0 top-[17%] text-center font-display text-5xl font-light text-gold-sheen">{numeral}</p>
      <div className="absolute inset-x-0 top-[52%] px-[16%] text-center">
        <p className="font-display text-2xl text-foreground italic">{title}</p>
        {material && <p className="mt-2 font-caps text-[11px] tracking-[0.2em] text-muted-foreground uppercase">{material}</p>}
      </div>
      {footer && <p className="absolute inset-x-0 top-[87.4%] text-center font-caps text-[12px] tracking-[0.24em] uppercase">{footer}</p>}
    </div>
  );
}
