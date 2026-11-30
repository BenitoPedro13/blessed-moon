import { GEAR } from "@/components/ornament/phase-ring";
import { litPath } from "@/components/ornament/phase-rule";

/** Twelve hour-marks between the gear and the moon: the dial's face. */
const MARKS = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  const r0 = i % 2 ? 80 : 76;
  return `M${(Math.cos(a) * r0).toFixed(2)} ${(Math.sin(a) * r0).toFixed(2)}L${(Math.cos(a) * 84).toFixed(2)} ${(Math.sin(a) * 84).toFixed(2)}`;
}).join("");

/**
 * What a chapter shows while its iris is shut: the hero's 48-tooth gear, a
 * dial face, and the chapter's moon at its phase in the middle, with the
 * numeral and name engraved beneath. Scrolling from chapter to chapter, the
 * moon in the dial gains a phase each time: the transition carries the motif.
 *
 * The gear turns one tooth per iris tick (`.chapter-dial-gear`, globals.css);
 * the whole dial falls away by the second tick. Decorative: the chapter's
 * heading carries the same words for assistive tech.
 */
export function PhaseDial({ lit, numeral, label }: { lit: number; numeral: string; label: string }) {
  return (
    <div aria-hidden="true" className="chapter-dial pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
      <svg viewBox="-100 -100 200 200" className="w-44 text-primary sm:w-52" fill="none" stroke="currentColor">
        <g className="chapter-dial-gear">
          <path d={GEAR} className="fill-royal/80" strokeWidth="0.7" strokeLinejoin="round" />
        </g>
        <circle r="88" className="fill-background" strokeWidth="0.6" />
        <circle r="86" strokeWidth="0.4" />
        <path d={MARKS} strokeWidth="0.7" />
        <circle r="68" strokeWidth="0.5" strokeDasharray="0.6 3" strokeLinecap="round" />
        <circle r="50" className="fill-royal" strokeWidth="0.9" />
        {lit > 0 && <path d={litPath(lit, 50)} fill="currentColor" stroke="none" />}
        <circle r="50" strokeWidth="0.9" />
      </svg>
      <p className="mt-5 font-display text-4xl font-light text-gold-sheen">{numeral}</p>
      <p className="mt-1 font-caps text-[12px] font-semibold tracking-[0.24em] text-primary uppercase">{label}</p>
    </div>
  );
}
