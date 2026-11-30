"use client";

import type { CSSProperties } from "react";

import { ChapterEyebrow, ChapterHeading } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import Link from "@/components/localized-link";
import { DecoDivider, GildedFrame } from "@/components/ornament";

const TIERS = [
  { name: "Landing Page / Website", href: null },
  { name: "Web App / Dashboard", href: null },
  { name: "Full product build", href: null },
  { name: "Social Media Strategy", href: "/services/social-media" },
] as const;

/**
 * Chapter V. The engagements as a ledger, not a price table: one gilded
 * plate, each tier on a dotted leader, diamond rules between rows, after the
 * dotted-rule slide in the celestial system. No figures, per the handoff:
 * every commission is quoted on a call. Under the pointer a pawl runs along
 * the row's leader and drops at its note (`.ledger-*`, globals.css).
 */
export function Engagements() {
  const { t } = useI18n();
  return (
    <div className="flex w-full max-w-3xl flex-col items-center text-center">
      <div data-part="head" className="flex flex-col items-center">
        <ChapterEyebrow numeral="V" label="Engagements" />
        <ChapterHeading text="One scope, agreed before the work begins." className="mt-4 max-w-2xl" size="md" />
      </div>
      <GildedFrame crest className="mt-9 w-full bg-background/94" bodyClassName="px-6 py-5 sm:px-12 sm:py-7">
        <ul>
          {TIERS.map((tier, i) => (
            <li key={tier.name} data-part="body" style={{ "--i": i } as CSSProperties}>
              {i > 0 && <DecoDivider variant="diamond" className="mx-auto my-1.5 h-4 w-40 text-primary/60" />}
              <div className="ledger-row flex items-baseline gap-3 py-2 text-left">
                {tier.href ? (
                  <Link href={tier.href} className="font-display text-[1.45rem] leading-tight text-gold-sheen italic underline decoration-primary/50 underline-offset-[5px] hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-[1.6rem]">
                    {t(tier.name)} <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className="font-display text-[1.45rem] leading-tight text-foreground sm:text-[1.6rem]">{t(tier.name)}</span>
                )}
                {/* the leader, with a pawl that runs along it to the hovered row's note */}
                <span aria-hidden="true" className="ledger-leader relative mb-1.5 hidden flex-1 border-b border-dotted border-primary/45 sm:block">
                  <svg viewBox="0 0 12 10" className="ledger-pawl absolute bottom-[-1px] left-0 h-2.5 w-3 text-primary" fill="currentColor">
                    <path d="M0 0H12L6 10Z" />
                  </svg>
                </span>
                <span className="ml-auto shrink-0 font-caps text-[10.5px] font-semibold tracking-[0.16em] text-primary uppercase sm:ml-0 sm:text-[11px]">{t(tier.href ? "its own offer" : "quoted on a call")}</span>
              </div>
            </li>
          ))}
        </ul>
      </GildedFrame>
      <p data-part="foot" className="mt-6 max-w-lg font-display text-[1.2rem] leading-snug text-foreground/85 italic">{t("Every commission is quoted on a call. No rate card, because no two worlds cost the same.")}</p>
    </div>
  );
}
