"use client";

import Image from "next/image";

import { ChapterEyebrow, ChapterHeading, ChapterLink } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import { ArchPanel } from "@/components/ornament";

/** copy.md §4. `covers` names today's service cards, so nothing is promised that wasn't already offered. */
const COMMISSIONS = [
  { title: "Living websites", line: "Art-directed sites with their own world: motion, illustration, sound where it earns it.", covers: "Websites · Landing Pages", emblem: "/art/emblem-sun-eye.webp" },
  { title: "Brand worlds", line: "An identity that moves: mark, type, palette, voice, and the scene they live in.", covers: "Branding · Design Systems", emblem: "/art/emblem-crescent-quill.webp" },
  { title: "Interactive pieces", line: "Campaigns, event platforms, pitches and installations: the web as a stage.", covers: "Campaigns · Events · Pitches", emblem: "/art/emblem-comet-stage.webp" },
  { title: "The engineering underneath", line: "Web apps, dashboards, e-commerce and mobile, built so the art is fast, accessible and maintainable.", covers: "Web Apps · Dashboards · Commerce · Mobile", emblem: "/art/emblem-orrery-gears.webp" },
] as const;

/**
 * Chapter III. The offer as four arched columns, after the celestial slide
 * system's arch row: an engraved emblem in each arch (AI, provenance in
 * TASK-illustration-pipeline.md), the commission, one line, what it covers.
 */
export function WhatIMake() {
  const { t } = useI18n();
  return (
    <div className="flex w-full max-w-6xl flex-col items-center text-center">
      <ChapterEyebrow numeral="III" label="What I make" />
      <ChapterHeading text="Four kinds of commission." className="mt-4" size="md" />
      <ul className="mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {COMMISSIONS.map((c) => (
          <li key={c.title} className="flex justify-center">
            <ArchPanel
              className="h-full w-full max-w-[17rem]"
              emblem={<Image src={c.emblem} alt="" width={480} height={480} sizes="160px" className="w-[88%] max-w-40 translate-y-[6%]" />}
            >
              <h3 className="font-display text-[1.55rem] leading-[1.1] text-foreground italic">{t(c.title)}</h3>
              <p className="mt-2.5 text-[14px] leading-[1.55] text-foreground/80">{t(c.line)}</p>
              <p className="mt-3 font-caps text-[10.5px] font-semibold tracking-[0.12em] text-primary uppercase">{t(c.covers)}</p>
            </ArchPanel>
          </li>
        ))}
      </ul>
      <ChapterLink href="/services/social-media" className="mt-7">{t("Social media strategy")}</ChapterLink>
    </div>
  );
}
