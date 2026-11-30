"use client";

import Image from "next/image";

import { ChapterEyebrow } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import { Cartouche, IlluminatedInitial } from "@/components/ornament";

/**
 * Chapter VI, the closing ask. A gilded ring wreathed in Nouveau swirls (AI
 * engraving, after the commission-ring ref) holds the heading and the one gold
 * Cartouche. The ring is the full moon at the end of the waxing: its disc
 * carries a faint moonlight under the night that keeps the type legible.
 */
export function Commission({ email }: { email: string | null }) {
  const { t } = useI18n();
  const opening = t("Bring me the brief.");
  return (
    <div className="relative flex w-full items-center justify-center">
      <div className="relative aspect-square w-[min(150vw,46rem)] shrink-0 sm:w-[min(92vw,46rem,calc(100dvh-12rem))]">
        {/* moonlight: a full disc, lit from within, under the ring */}
        <div aria-hidden="true" className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle,rgba(11,16,36,0.94)_52%,rgba(17,34,80,0.9)_74%,rgba(243,223,162,0.16)_96%,transparent_100%)] shadow-[0_0_120px_10px_rgba(243,223,162,0.12)]" />
        <Image src="/art/commission-ring.webp" alt="" fill sizes="(min-width: 640px) 46rem, 150vw" className="pointer-events-none object-contain" />
        <div className="absolute inset-[25%] flex flex-col items-center justify-center text-center">
          <ChapterEyebrow numeral="VI" label="Commission" />
          <h2 className="mt-3 flex items-center gap-2.5 text-left font-display text-[clamp(1.5rem,2.5vw,2.05rem)] leading-[1.1] font-light text-foreground">
            <IlluminatedInitial letter={opening.charAt(0)} className="size-[1.32em] text-[1.7em]" letterClassName="translate-y-[0.04em]" />
            <span>
              <span className="sr-only">{opening.charAt(0)}</span>
              {opening.slice(1)}
              <br />
              <span className="foil-text italic">{t("I'll bring the world.")}</span>
            </span>
          </h2>
          <p className="mt-3 max-w-[19rem] text-[14px] leading-[1.6] text-foreground/80">{t("Tell me what you're making and who it's for. I read every enquiry and reply personally.")}</p>
          <Cartouche href="/contact" size="lg" className="mt-5">{t("Commission a piece")}</Cartouche>
          {email && <p className="mt-4 font-caps text-[11px] font-semibold tracking-[0.14em] text-muted-foreground select-all">{email}</p>}
        </div>
      </div>
    </div>
  );
}
