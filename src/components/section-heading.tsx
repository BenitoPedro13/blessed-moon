import { Sparkle } from "@/components/ornament";

const ROMAN: [number, string][] = [
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/** "01" → "I", "07" → "VII". Anything that isn't a small positive integer is
 * returned as written, so letters (`A`, `B`) and labels pass straight through. */
export function toRoman(value: string) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > 39) return value;
  let rest = n;
  let out = "";
  for (const [v, s] of ROMAN) {
    while (rest >= v) {
      out += s;
      rest -= v;
    }
  }
  return out;
}

/**
 * The section eyebrow: `I · About`, set in Deco caps with a sparkle. The
 * number stays a real sequence marker (the sections are read in order), now in
 * Roman numerals, the way a folio numbers its plates.
 */
export function SectionHeading({
  number,
  label,
  /** Defaults to the standalone spacing. `TerminalPanel` passes its own, since
   * in a title bar the label is flush with the rule beside it. */
  className = "mb-2",
}: {
  number: string;
  label: string;
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-2 font-caps text-[11.5px] tracking-[0.18em] text-muted-foreground uppercase ${className}`}>
      <Sparkle size={8} className="shrink-0 text-primary" />
      <span className="text-primary">{toRoman(number)}</span>
      <span aria-hidden="true">·</span>
      <span>{label}</span>
    </p>
  );
}
