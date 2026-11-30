"use client";

import Image from "next/image";

import { useI18n } from "@/components/locale-provider";
import { Cartouche, FrontispieceFrame, PhaseRing, Sparkle } from "@/components/ornament";
import { Reveal } from "@/components/reveal";
import { ScrollStage } from "@/components/scroll-stage";

/**
 * Overture: the homepage opens on a framed plate, after a gold-foil book
 * cover (TASK-overture-plate.md). The frame holds still while the pin plays
 * out; only the plate's contents fade and recede into the page.
 */
export function Hero() {
  const { t } = useI18n();

  return (
    <section
      aria-label={t("Hero")}
      data-ascii-keyframe="0"
      data-frame-label={t("HERO")}
      className="relative -mt-(--nav-h)"
    >
      <ScrollStage heightMultiplier={2}>
        <div className="relative flex h-dvh w-full flex-col items-center justify-center px-8 pt-24 pb-28 text-center sm:px-16">
          <FrontispieceFrame className="inset-x-3 top-[calc(var(--nav-h)+0.5rem)] bottom-3 sm:inset-x-6 sm:bottom-6" />
          {/* a pool of night behind the type, so the painted clouds never sit
              under running text (contrast), while the frame and the corners
              keep the full painting */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_44%_46%_at_50%_58%,rgba(11,16,36,0.88),rgba(11,16,36,0.55)_55%,transparent_80%)]" />
          <div
            style={{
              opacity: "calc(1 - var(--stage-progress, 0))",
              transform: "scale(calc(1 - var(--stage-progress, 0) * 0.12))",
            }}
            className="relative w-full max-w-5xl"
          >
            <Reveal className="flex w-full flex-col items-center">
              <PhaseRing className="mb-5 w-36 sm:mb-6 sm:w-44">
                {/* AI-generated engraving (TASK-illustration-pipeline.md, provenance table) */}
                <Image src="/art/medallion-sun-moon.webp" alt="" width={720} height={720} priority className="size-full object-contain" />
              </PhaseRing>
              <p className="flex items-center gap-2.5 font-caps text-[10px] tracking-[0.14em] whitespace-nowrap text-primary/85 uppercase sm:gap-3 sm:text-[12px] sm:tracking-[0.22em]">
                <Sparkle size={8} />
                {t("Blessed Moon · Studio · MMXXVI")}
                <Sparkle size={8} />
              </p>
              <h1 className="mt-5 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] font-light tracking-[-0.015em] text-foreground">
                <span className="foil-text foil-text-swash font-flourish text-[1.05em] font-normal">{t("Art,")}</span> {t("engineered")}
                <br />
                {t("for the web.")}
              </h1>
              <p className="mx-auto mt-7 max-w-xl text-[15px] leading-[1.7] text-muted-foreground sm:text-base">
                {t("Art direction, illustration-led design and engineering in one hand: sites people remember, built to keep working long after launch.")}
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-5">
                <Cartouche href="/contact" size="lg">{t("Commission a piece")}</Cartouche>
                <Cartouche href="/work" variant="line" flourish={false}>{t("See the work")}</Cartouche>
              </div>
            </Reveal>
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
