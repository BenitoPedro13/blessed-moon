/**
 * A manuscript drop cap: one decorative capital stamped in gold foil, inside
 * a gilded square on royal ground, with a Nouveau vine curling from the top
 * left and stars in the field. This is where the site's most artistic faces live:
 * one letter per chapter, never running text.
 *
 * The letter is decoration (`aria-hidden`). The paragraph it heads must still
 * begin with its real first letter, visually hidden, so it reads correctly.
 * Pass the face as `fontClassName` (a next/font className or a font-* utility).
 */
export function IlluminatedInitial({
  letter,
  fontClassName = "font-initial",
  className = "size-24 text-[4.5rem]",
  letterClassName = "",
}: {
  letter: string;
  fontClassName?: string;
  className?: string;
  /** Per-face optical nudges (baseline, size), since display faces sit differently in the box. */
  letterClassName?: string;
}) {
  return (
    <span aria-hidden="true" className={`relative inline-flex shrink-0 items-center justify-center border border-primary/70 bg-royal/80 ${className}`}>
      <span className="absolute inset-[5px] border border-primary/35" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full text-primary" fill="none" stroke="currentColor">
        {/* vine: leaves the top-left corner, curls, and trails down the left side */}
        <path d="M9 9C24 12 26 26 18 30C12 33 9 26 14 23C18 21 21 25 19 27" strokeWidth="0.9" />
        <path d="M9 9C12 30 8 52 14 70C17 79 13 86 9 91" strokeWidth="0.7" />
        <path d="M13 44C7 43 6 37 10 35C9 39 11 42 13 44Z" fill="currentColor" stroke="none" />
        <path d="M14 63C20 61 22 55 18 53C19 57 17 60 14 63Z" fill="currentColor" stroke="none" />
        <circle cx="9" cy="91" r="1.4" fill="currentColor" stroke="none" />
        {/* stars in the field */}
        <path d="M84 14 85 17 88 18 85 19 84 22 83 19 80 18 83 17Z" fill="currentColor" stroke="none" />
        <circle cx="76" cy="84" r="1" fill="currentColor" stroke="none" />
        <circle cx="88" cy="70" r="0.8" fill="currentColor" stroke="none" />
      </svg>
      <span className={`foil-text relative leading-none ${fontClassName} ${letterClassName}`}>{letter}</span>
    </span>
  );
}
