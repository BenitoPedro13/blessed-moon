import type { CSSProperties } from "react";

import { PhaseRule } from "@/components/ornament/phase-rule";

/** Top-left corner: a Nouveau scroll curling in from the corner, a leaf, a
 * foil boss. The other three corners mirror it in CSS, so strokes stay crisp
 * at any plate size. */
function CornerScroll({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={`absolute size-16 text-primary sm:size-24 ${className}`} style={style} fill="none" stroke="currentColor">
      <path d="M10 88C10 44 44 10 88 10" strokeWidth="0.8" />
      <path d="M10 62C12 34 34 12 62 10" strokeWidth="0.5" />
      {/* the whiplash: out of the corner, into a spiral */}
      <path d="M10 10C30 12 40 22 40 34C40 44 32 48 26 44C20 40 22 32 28 32C32 32 33 37 30 38" strokeWidth="0.9" />
      <path d="M10 10C12 30 22 40 34 40" strokeWidth="0.7" />
      <path d="M44 22C52 16 60 18 62 24C56 22 50 24 44 22Z" fill="currentColor" stroke="none" />
      <path d="M22 44C16 52 18 60 24 62C22 56 24 50 22 44Z" fill="currentColor" stroke="none" />
      <circle cx="10" cy="10" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="88" cy="10" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="10" cy="88" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * A chapter's plate: the quieter sibling of the hero's FrontispieceFrame.
 * Two hairline rules (CSS borders, never stretched), Nouveau corner scrolls,
 * and a crest that is the homepage's motif itself: the phase rule, with this
 * chapter's moon lit (TASK-illuminated-homepage-chapters.md §1).
 */
export function PlateFrame({ station, className = "" }: { station: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {/* the top rules break for the crest instead of running under it,
          since a patch of flat night would show against the painted sky */}
      <span className="absolute inset-0 border border-t-0 border-primary/40" />
      <span className="absolute inset-2 border border-t-0 border-primary/20" />
      {(["left-0 right-[calc(50%+8.25rem)] sm:right-[calc(50%+10.75rem)]", "right-0 left-[calc(50%+8.25rem)] sm:left-[calc(50%+10.75rem)]"] as const).map((side) => (
        <span key={side} className={`absolute top-0 ${side}`}>
          <span className="absolute inset-x-0 top-0 border-t border-primary/40" />
          <span className="absolute inset-x-2 top-2 border-t border-primary/20" />
        </span>
      ))}
      <CornerScroll className="top-0 left-0" />
      <CornerScroll className="top-0 right-0" style={{ transform: "scaleX(-1)" }} />
      <CornerScroll className="bottom-0 left-0" style={{ transform: "scaleY(-1)" }} />
      <CornerScroll className="right-0 bottom-0" style={{ transform: "scale(-1)" }} />
      {/* crest: the phase rule sits across the top rule on a patch of night */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <PhaseRule current={station} className="w-60 sm:w-80" />
      </div>
      {/* foot: a diamond on the bottom rule */}
      <svg viewBox="0 0 120 20" className="absolute bottom-0 left-1/2 h-5 w-28 -translate-x-1/2 translate-y-1/2 text-primary" fill="none" stroke="currentColor">
        <path d="M4 10H44M76 10H116" strokeWidth="0.8" />
        <path d="M60 1 69 10 60 19 51 10Z" className="fill-background" strokeWidth="0.9" />
        <path d="M60 5.5 64.5 10 60 14.5 55.5 10Z" fill="currentColor" stroke="none" />
        <circle cx="4" cy="10" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="116" cy="10" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}
