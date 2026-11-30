/**
 * A versal: the decorated capital a manuscript sets *in* a heading line,
 * as opposed to the boxed initial that opens a paragraph. Foil, in the
 * initial face, on the baseline of the line it starts, with an engraved vine
 * curling behind it. No box, so the word reads whole ("Worlds", not "W | orlds").
 *
 * Decorative: render the real letter for assistive tech next to it
 * (ChapterHeading does), since this one is aria-hidden.
 */
export function Versal({ letter, className = "" }: { letter: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-block ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 size-[1.5em] -translate-x-[58%] -translate-y-[54%] text-primary/55" fill="none" stroke="currentColor">
        {/* the vine: rises behind the stem, curls over the top, drops a leaf */}
        <path d="M30 92C22 70 26 44 40 28C52 14 72 12 80 22C86 30 80 40 72 38C66 36 66 28 72 28" strokeWidth="1.3" />
        <path d="M34 66C24 64 18 56 22 50C26 56 30 60 34 66Z" fill="currentColor" stroke="none" />
        <path d="M44 24C42 16 46 9 52 10C50 15 48 20 44 24Z" fill="currentColor" stroke="none" />
        <path d="M86 70 88 75 93 77 88 79 86 84 84 79 79 77 84 75Z" fill="currentColor" stroke="none" />
        <circle cx="30" cy="92" r="1.8" fill="currentColor" stroke="none" />
      </svg>
      <span className="foil-text relative font-initial">{letter}</span>
    </span>
  );
}
