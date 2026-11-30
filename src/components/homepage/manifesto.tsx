"use client";

import Image from "next/image";

import { ChapterEyebrow, ChapterLink } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import { ArchPanel, IlluminatedInitial, MoonPhase, Sunburst } from "@/components/ornament";

const DISCIPLINES = [
  { title: "The art", line: "Art direction, illustration-led identity, motion, the scene a brand lives in.", emblem: "sun" },
  { title: "The engineering", line: "Architecture, performance, accessibility, and a CMS the client can run.", emblem: "moon" },
] as const;

function Discipline({ title, line, emblem }: (typeof DISCIPLINES)[number]) {
  const { t } = useI18n();
  return (
    <ArchPanel
      className="w-full max-w-[17rem]"
      emblem={emblem === "sun" ? <Sunburst rays={21} className="mb-[-2px] w-[78%]" /> : <MoonPhase lit={0.18} size={64} className="mb-3 text-primary" />}
    >
      <h3 className="font-display text-[1.7rem] leading-tight text-foreground italic">{t(title)}</h3>
      <p className="mt-2 text-[14.5px] leading-[1.6] text-foreground/80">{t(line)}</p>
    </ArchPanel>
  );
}

/**
 * Chapter I. A manuscript page: the manifesto opens on an illuminated
 * capital, and under it the two disciplines stand as a sun-and-moon diptych
 * either side of the emblem that joins them, one hand holding brush and
 * compass (TASK-illuminated-homepage-chapters.md §3).
 */
export function Manifesto() {
  const { t } = useI18n();
  const opening = t("Most of the web is assembled.");
  return (
    <div className="flex w-full max-w-6xl flex-col items-center">
      <ChapterEyebrow numeral="I" label="Manifesto" />
      <p className="mt-6 max-w-[46rem] text-left font-display text-[clamp(1.3rem,2.05vw,1.8rem)] leading-[1.42] text-foreground/90">
        <IlluminatedInitial letter={opening.charAt(0)} className="float-left mt-[0.3em] mr-3.5 size-[1.78em] text-[2.4em] sm:mr-4" letterClassName="translate-y-[0.04em]" />
        <span className="sr-only">{opening.charAt(0)}</span>
        <span className="text-foreground">{opening.slice(1)}</span>{" "}
        {t("Some of it is made: a world with its own light, its own material, its own reason to be remembered.")}{" "}
        {t("I make those, and I engineer them so the wonder doesn't cost speed, access or a working site.")}
      </p>
      <div className="mt-9 grid w-full items-end justify-items-center gap-8 sm:grid-cols-[1fr_auto_1fr] sm:gap-6 lg:gap-12">
        <Discipline {...DISCIPLINES[0]} />
        <div className="flex flex-col items-center text-center sm:pb-3">
          {/* AI engraving (TASK-illustration-pipeline.md, provenance) */}
          <Image src="/art/emblem-one-hand.webp" alt="" width={900} height={900} sizes="240px" className="w-56 lg:w-72" />
          <p className="-mt-5 font-display text-[1.7rem] text-gold-sheen italic lg:text-[1.9rem]">{t("Two disciplines, one hand.")}</p>
          <ChapterLink href="/about" className="mt-3">{t("About the studio")}</ChapterLink>
        </div>
        <Discipline {...DISCIPLINES[1]} />
      </div>
    </div>
  );
}
