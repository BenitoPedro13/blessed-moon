"use client";

import { useI18n } from "@/components/locale-provider";
import Link from "@/components/localized-link";
import { IlluminatedInitial, Sparkle } from "@/components/ornament";

/** The eyebrow every plate opens with: `II · The Work` in inscription caps between sparkles. */
export function ChapterEyebrow({ numeral, label, className = "" }: { numeral: string; label: string; className?: string }) {
  const { t } = useI18n();
  return (
    <p className={`flex items-center gap-2.5 font-caps text-[11px] font-semibold tracking-[0.2em] whitespace-nowrap text-primary uppercase sm:text-[12.5px] ${className}`}>
      <Sparkle size={8} />
      <span>{numeral}</span>
      <span aria-hidden="true" className="text-primary/60">·</span>
      <span>{t(label)}</span>
      <Sparkle size={8} />
    </p>
  );
}

/**
 * A chapter heading that opens on an illuminated capital, as a manuscript
 * page opens its chapter. The capital is taken from the *translated* heading,
 * so Portuguese gets its own letter; the real first letter stays in the
 * `<h2>` (visually hidden) so the heading reads whole to assistive tech.
 */
export function ChapterHeading({ text, className = "", size = "lg" }: { text: string; className?: string; size?: "lg" | "md" }) {
  const { t } = useI18n();
  const heading = t(text);
  const first = heading.charAt(0);
  const rest = heading.slice(1);
  const lg = size === "lg";
  return (
    <h2 className={`flex items-center gap-2.5 font-display font-light tracking-[-0.01em] text-foreground sm:gap-3 ${lg ? "text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.02]" : "text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.05]"} ${className}`}>
      <IlluminatedInitial
        letter={first}
        className={lg ? "size-[1.55em] text-[1.18em]" : "size-[1.6em] text-[1.2em]"}
        letterClassName="translate-y-[0.04em]"
      />
      <span className="text-left text-balance">
        <span className="sr-only">{first}</span>
        {rest}
      </span>
    </h2>
  );
}

/** A quiet text link in inscription caps, for the secondary way out of a plate. */
export function ChapterLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`chapter-link inline-flex items-center gap-2 font-caps text-[12px] font-semibold tracking-[0.18em] text-gold-sheen uppercase underline decoration-primary/50 underline-offset-[6px] transition-colors hover:text-foreground hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-[12.5px] ${className}`}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
