import type { ReactNode } from "react";

/**
 * An arch-topped panel, after the three-arch columns of the celestial slide
 * system: a semicircular cap over straight sides, double hairline rule, on a
 * deep navy fill so text never sits on the painted clouds.
 *
 * Fluid width without distortion: the cap is its own 2:1 SVG (a semicircle
 * is always 2:1 at full width), and the sides are CSS borders. The inner rule
 * is offset 3.5% of the width on both, so the cap and the sides meet cleanly.
 * `emblem` sits inside the arch. Under the pointer the arch lifts, the
 * emblem turns a tooth and the inner rule brightens (`.arch-*`, globals.css).
 */
export function ArchPanel({ emblem, children, className = "" }: { emblem?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`arch-panel relative flex flex-col text-primary ${className}`}>
      <div className="relative aspect-[2/1] w-full">
        <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full overflow-visible" fill="none" stroke="currentColor">
          <path d="M0.5 100A99.5 99.5 0 0 1 199.5 100Z" className="fill-background/92" stroke="none" />
          <path d="M0.5 100A99.5 99.5 0 0 1 199.5 100" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeOpacity="0.7" />
          <path d="M7 100A93 93 0 0 1 193 100" className="arch-inner" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeOpacity="0.35" />
          <path d="M100 1.5 102 4.5 100 7.5 98 4.5Z" fill="currentColor" stroke="none" />
        </svg>
        {emblem && <div className="arch-emblem absolute inset-x-[18%] top-[16%] bottom-0 flex items-end justify-center">{emblem}</div>}
      </div>
      <div className="relative flex-1 border-x border-b border-primary/70 bg-background/92 [border-color:color-mix(in_oklch,var(--primary)_70%,transparent)]">
        <span aria-hidden="true" className="arch-inner pointer-events-none absolute inset-x-[3.5%] top-0 bottom-2 border-x border-b border-primary/35" />
        <div className="relative px-[12%] pt-4 pb-7 text-center">{children}</div>
      </div>
    </div>
  );
}
