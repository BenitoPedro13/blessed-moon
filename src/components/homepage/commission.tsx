"use client";

import Image from "next/image";

import { ChapterEyebrow } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import { Cartouche, Versal } from "@/components/ornament";

/** The bezel inside the ring: 72 ticks, every sixth long. It advances one tick
 * every two seconds, like a clock (`.commission-bezel`, globals.css). */
const BEZEL = Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * Math.PI * 2;
  const r0 = i % 6 ? 96 : 92.5;
  return `M${(Math.cos(a) * r0).toFixed(2)} ${(Math.sin(a) * r0).toFixed(2)}L${(Math.cos(a) * 99).toFixed(2)} ${(Math.sin(a) * 99).toFixed(2)}`;
}).join("");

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
        <svg viewBox="-100 -100 200 200" aria-hidden="true" className="commission-bezel absolute inset-[21%] text-primary/70" fill="none" stroke="currentColor">
          <path d={BEZEL} strokeWidth="0.6" />
        </svg>
        <Image src="/art/commission-ring.webp" alt="" fill sizes="(min-width: 640px) 46rem, 150vw" className="pointer-events-none object-contain" />
        <div className="absolute inset-[25%] flex flex-col items-center justify-center text-center">
          <div data-part="head" className="flex flex-col items-center">
            <ChapterEyebrow numeral="VI" label="Commission" />
            <h2 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.12] font-light text-foreground">
              <Versal letter={opening.charAt(0)} className="text-[1.3em] leading-none" />
              <span className="sr-only">{opening.charAt(0)}</span>
              {opening.slice(1)}
              <br />
              <span className="foil-text italic">{t("I'll bring the world.")}</span>
            </h2>
          </div>
          <p data-part="body" className="mt-3 max-w-[19rem] text-[14px] text-balance leading-[1.6] text-foreground/80">{t("Tell me what you're making and who it's for. I read every enquiry and reply personally.")}</p>
          <div data-part="foot" className="mt-5 flex flex-col items-center">
            <Cartouche href="/contact" size="lg">{t("Commission a piece")}</Cartouche>
            {email && <p className="mt-4 font-caps text-[11px] font-semibold tracking-[0.14em] text-muted-foreground select-all">{email}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
