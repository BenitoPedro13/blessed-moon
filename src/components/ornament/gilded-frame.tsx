import type { CSSProperties, ReactNode } from "react";

/** One corner knot: a quarter arc around the corner, plus a dot. Drawn for the
 * top-left corner; the others are mirrored with CSS scale, so the stroke
 * stays crisp at any frame size. */
function Knot({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={`pointer-events-none absolute size-7 text-primary ${className}`} style={style} fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M2 24A22 22 0 0 0 24 2" />
      <path d="M2 14A12 12 0 0 0 14 2" strokeWidth="0.7" />
      <circle cx="6" cy="6" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * A fluid gilded plate: double hairline rule, four corner knots and an
 * optional crest. Works at any aspect because nothing is stretched: the rules
 * are CSS borders and the ornaments are fixed-size SVG pinned to the corners.
 * Arches live in `TarotPlate`, which needs a fixed aspect.
 */
export function GildedFrame({
  children,
  crest = false,
  className = "",
  bodyClassName = "p-6 sm:p-10",
  as: Tag = "div",
}: {
  children: ReactNode;
  crest?: boolean;
  className?: string;
  bodyClassName?: string;
  as?: "div" | "section" | "article" | "aside";
}) {
  return (
    <Tag className={`relative border border-sapphire/70 bg-panel backdrop-blur-md ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-sapphire/40" />
      <Knot className="top-0 left-0" />
      <Knot className="top-0 right-0" style={{ transform: "scaleX(-1)" }} />
      <Knot className="bottom-0 left-0" style={{ transform: "scaleY(-1)" }} />
      <Knot className="right-0 bottom-0" style={{ transform: "scale(-1)" }} />
      {crest && (
        <svg viewBox="0 0 120 20" aria-hidden="true" className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-28 -translate-x-1/2 text-primary" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M8 10H46M74 10H112" />
          <path d="M60 1 69 10 60 19 51 10Z" className="fill-background" />
          <path d="M60 5 65 10 60 15 55 10Z" fill="currentColor" stroke="none" />
        </svg>
      )}
      <div className={`relative ${bodyClassName}`}>{children}</div>
    </Tag>
  );
}
