"use client";

import type { CSSProperties } from "react";

import { ChapterEyebrow, ChapterHeading } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import { litPath } from "@/components/ornament";

const STEPS = [
  { lit: 0, phase: "new", title: "Listen", line: "Understand the people, the offer and what the site must make true." },
  { lit: 0.25, phase: "crescent", title: "Find the material", line: "Choose what the world is made of, and prove it in a working study, not a moodboard." },
  { lit: 0.5, phase: "half", title: "Build in reviewable slices", line: "Every week something you can open, judge and change." },
  { lit: 1, phase: "full", title: "Launch and keep it alive", line: "Ship, measure, and stay to look after it." },
] as const;

/** Small ring of teeth around each moon: the escapement wheel it ticks on. */
const TEETH = Array.from({ length: 32 }, (_, i) => {
  const a = (i / 32) * Math.PI * 2;
  return `M${(Math.cos(a) * 40).toFixed(2)} ${(Math.sin(a) * 40).toFixed(2)}L${(Math.cos(a) * 43).toFixed(2)} ${(Math.sin(a) * 43).toFixed(2)}`;
}).join("");

function ProcessMoon({ lit, label }: { lit: number; label: string }) {
  return (
    <svg viewBox="-46 -46 92 92" role="img" aria-label={label} className="relative w-24 text-primary lg:w-28" fill="none" stroke="currentColor">
      <g className="process-wheel">
        <path d={TEETH} strokeWidth="0.8" />
        <circle r="40" strokeWidth="0.5" />
      </g>
      <circle r="32" className="fill-royal" strokeWidth="0.9" />
      <g className="process-lit">
        {lit > 0 ? <path d={litPath(lit, 32)} fill="currentColor" stroke="none" /> : <circle r="27" strokeWidth="0.6" strokeDasharray="0.8 3" strokeLinecap="round" />}
      </g>
    </svg>
  );
}

/**
 * Chapter IV: four steps as four moons on one dotted orbit, after the moth
 * card's phase row. Once the plate is assembled the moons light one by one,
 * each a ratchet tick off `--stage-progress` (`.process-step`, globals.css);
 * outside the pin (flow, reduced motion, no JS) all four are lit. Hovering a
 * step turns its wheel two teeth and lights it.
 */
export function Process() {
  const { t } = useI18n();
  return (
    <div className="flex w-full max-w-6xl flex-col items-center text-center">
      <div data-part="head" className="flex flex-col items-center">
        <ChapterEyebrow numeral="IV" label="Process" />
        <ChapterHeading text="From new moon to full." className="mt-4" size="md" />
      </div>
      <div className="relative mt-10 w-full max-w-5xl">
        {/* the orbit: a shallow dotted arc through the four moons */}
        <svg aria-hidden="true" data-part="body" viewBox="0 0 1000 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 hidden h-28 w-full text-primary lg:block" fill="none" stroke="currentColor">
          <path d="M20 96C300 -4 700 -4 980 96" strokeWidth="1.2" strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="relative grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, k) => (
            <li key={step.title} data-part="body" className={`process-step relative flex flex-col items-center ${k === 1 || k === 2 ? "lg:-mt-5" : "lg:mt-5"}`} style={{ "--k": k } as CSSProperties}>
              <ProcessMoon lit={step.lit} label={t(`${step.phase} moon`)} />
              {/* a pool of night under the words, so they never sit on a painted cloud */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-[-1.5rem] top-[5.5rem] bottom-[-1.25rem] bg-[radial-gradient(closest-side,rgba(11,16,36,0.88),rgba(11,16,36,0.6)_60%,transparent)] lg:top-[6.5rem]" />
              <p className="relative mt-4 font-caps text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">{["I", "II", "III", "IV"][k]}</p>
              <h3 className="relative mt-1.5 font-display text-[1.6rem] leading-[1.1] text-foreground italic">{t(step.title)}</h3>
              <p className="relative mt-2 max-w-[15rem] text-[14.5px] leading-[1.6] text-pretty text-foreground/85">{t(step.line)}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
