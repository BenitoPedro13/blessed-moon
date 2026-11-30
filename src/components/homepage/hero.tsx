"use client";

import { useI18n } from "@/components/locale-provider";


import { Reveal } from "@/components/reveal";
import { ScrollStage } from "@/components/scroll-stage";
import { Cartouche } from "@/components/ornament";

const CORNER_LABELS = [
  { label: "B", className: "top-6 left-7 sm:top-8 sm:left-10" },
  { label: "S", className: "top-6 right-7 sm:top-8 sm:right-10" },
  { label: "M", className: "bottom-6 left-7 sm:bottom-8 sm:left-10" },
  { label: "26", className: "bottom-6 right-7 sm:bottom-8 sm:right-10" },
] as const;

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      aria-label={t("Hero")}
      data-ascii-keyframe="0"
      data-frame-label={t("HERO")}
      className="relative"
    >
      <ScrollStage heightMultiplier={2}>
        <div className="relative flex w-full flex-col items-center px-7 py-24 text-center">
          {CORNER_LABELS.map((corner) => (
            <span
              key={corner.label}
              aria-hidden="true"
              style={{ opacity: "calc(1 - var(--stage-progress, 0) * 0.85)" }}
              className={`absolute font-sans text-xs text-muted-foreground/50 ${corner.className}`}
            >
              {t(corner.label)}
            </span>
          ))}
          {/* This block fades/scales out via `--stage-progress` (set by the
              ScrollStage wrapper above) as the pin plays out — layered on a
              plain wrapper div rather than on Reveal's own motion.div, so
              this scroll-pin transform and Reveal's independent mount
              animation don't fight over the same style properties. */}
          <div
            style={{
              opacity: "calc(1 - var(--stage-progress, 0))",
              transform: "scale(calc(1 - var(--stage-progress, 0) * 0.12))",
            }}
            className="w-full max-w-4xl"
          >
            <Reveal className="w-full max-w-4xl">
              <h1 aria-label={t("Clarity is the feature.")} className="mx-auto flex w-full flex-col items-center font-sans font-semibold tracking-[-0.01em] text-primary uppercase">
                <span className="text-[clamp(2.75rem,8vw,4.5rem)] leading-none text-primary">{t("CLARITY IS")}</span>
                <span className="text-[clamp(2.75rem,8vw,4.5rem)] leading-none text-primary">{t("THE FEATURE.")}</span>
              </h1>
              {/* The first screen says what the studio does and offers the two
                  next steps, instead of leaving both to the end of the page
                  (TASK-homepage-conversion-and-navigation.md §2). */}
              <p className="mx-auto mt-6 max-w-md text-[14px] leading-[1.65] text-muted-foreground sm:text-[15px]">{t("Strategy, design and engineering for founders who need software that holds up.")}</p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-5">
                <Cartouche href="/contact" size="lg">{t("Start a project")}</Cartouche>
                <Cartouche href="/work" variant="line" flourish={false}>{t("See the work")}</Cartouche>
              </div>
            </Reveal>
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
