"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

import { ChapterEyebrow, ChapterLink } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import { MoonPhase, Sunburst } from "@/components/ornament";

/** The two halves of the one hand. Lines are new copy (flagged in the task doc). */
const HALVES = [
  { title: "The art", line: "I art-direct, illustrate and animate a world for your brand.", emblem: "sun" },
  { title: "The engineering", line: "I build it to load fast, work for everyone, and stay yours to edit.", emblem: "moon" },
] as const;

/**
 * Chapter I, read top to bottom in one column, the order the argument runs
 * (TASK-illuminated-homepage-chapters.md, second pass):
 *   the claim (assembled / *made*) → the emblem and its caption → the two
 *   halves it holds, hanging from it on engraved arms → the difference → About.
 * Each block is a part of the plate's assembly (`data-part`), so it arrives in
 * reading order too.
 */
export function Manifesto() {
  const { t } = useI18n();
  return (
    <div className="flex w-full max-w-4xl flex-col items-center text-center">
      <div data-part="head" className="flex flex-col items-center">
        <ChapterEyebrow numeral="I" label="Manifesto" />
        <h2 className="mt-5 font-display font-light text-foreground">
          <span className="block text-[clamp(1.15rem,1.7vw,1.45rem)] text-foreground/75 italic">{t("Most of the web is assembled.")}</span>
          <span className="mt-1 block text-[clamp(2.5rem,5.2vw,4.3rem)] leading-[1.04] tracking-[-0.01em]">
            {t("Some of it is")}{" "}
            <span className="foil-text foil-text-swash font-flourish text-[1.08em] font-normal">{t("made")}</span>
            <span className="-ml-[0.12em]">.</span>
          </span>
        </h2>
      </div>

      <div data-part="body" style={{ "--i": 0 } as CSSProperties} className="mt-1 flex flex-col items-center">
        {/* AI engraving (TASK-illustration-pipeline.md, provenance) */}
        <Image src="/art/emblem-one-hand.webp" alt="" width={900} height={900} sizes="200px" className="w-36 sm:w-44 lg:w-48" />
        <p className="-mt-4 font-display text-[1.45rem] leading-tight text-gold-sheen italic sm:text-[1.6rem]">{t("Two disciplines, one hand.")}</p>
      </div>

      <div data-part="body" style={{ "--i": 1 } as CSSProperties} className="w-full max-w-3xl">
        {/* the arms: a stem from the caption, a bar, a drop to each half */}
        <svg viewBox="0 0 400 34" preserveAspectRatio="none" aria-hidden="true" className="mx-auto h-8 w-[56%] text-primary" fill="none" stroke="currentColor">
          <path d="M200 1V14M100 14H300M100 14V31M300 14V31" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M200 14m-3.5 0 3.5-3.5 3.5 3.5-3.5 3.5Z" className="fill-background" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-10">
          {HALVES.map((half) => (
            <div key={half.title} className="flex flex-col items-center">
              <span aria-hidden="true" className="flex h-11 items-end">
                {half.emblem === "sun" ? <Sunburst rays={17} className="w-[5.25rem] text-primary" /> : <MoonPhase lit={0.18} size={36} className="text-primary" />}
              </span>
              <h3 className="mt-1.5 font-display text-[1.6rem] leading-tight text-foreground italic">{t(half.title)}</h3>
              <p className="mt-1.5 max-w-[19rem] text-[15px] leading-[1.6] text-pretty text-foreground/85">{t(half.line)}</p>
            </div>
          ))}
        </div>
      </div>

      <div data-part="foot" className="mt-7 flex flex-col items-center">
        <p className="max-w-xl font-display text-[clamp(1.2rem,1.7vw,1.4rem)] leading-snug text-balance text-foreground/90 italic">
          {t("No hand-off between the person who imagines it and the person who builds it.")}
        </p>
        <ChapterLink href="/about" className="mt-3.5">{t("About the studio")}</ChapterLink>
      </div>
    </div>
  );
}
