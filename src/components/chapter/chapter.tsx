"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

import { useI18n } from "@/components/locale-provider";
import { PHASE_STATIONS } from "@/components/ornament/phase-rule";
import { ScrollStage } from "@/components/scroll-stage";
import { trackHomeSection, type HomeSection } from "@/lib/analytics";

import { PhaseDial } from "./phase-dial";
import { PlateFrame } from "./plate-frame";

const DWELL_MS = 600;
const noop = () => () => {};

/**
 * One homepage chapter as a plate (TASK-illuminated-homepage-chapters.md):
 * pinned by a ScrollStage, framed, and opened and closed by an iris that
 * ratchets with `--stage-progress`. Everything mechanical is CSS keyed off the
 * progress the stage already writes through frame-loop.ts (`.chapter-*` in
 * globals.css): this component adds no per-frame work.
 *
 * Safe by default: the iris only engages once mounted (`data-iris="armed"`),
 * so without JS every plate is open; flow mode (content taller than the
 * viewport, reduced motion) and keyboard focus inside also force it open.
 */
export function Chapter({
  id,
  aliases = [],
  numeral,
  label,
  station,
  keyframe,
  analytics,
  close = true,
  heightMultiplier = 2.1,
  children,
}: {
  id: string;
  /** Older anchors that should still land here (e.g. the nav's `#services`). */
  aliases?: string[];
  numeral: string;
  label: string;
  /** Index into PHASE_STATIONS: how full the moon is on this plate. */
  station: number;
  keyframe: number;
  analytics?: HomeSection;
  /** The last chapter opens and stays open into the footer. */
  close?: boolean;
  heightMultiplier?: number;
  children: ReactNode;
}) {
  const { t } = useI18n();
  // false on the server and during hydration, true once on the client
  const armed = useSyncExternalStore(noop, () => true, () => false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Arming is the one thing that must wait for the client: until it runs, the
  // plate is open (the boot-screen rule: base state is the final state).

  // `home-section-reached`, once per view after a dwell. An observer, not the
  // frame loop: it works the same pinned or in flow, and costs nothing per frame.
  useEffect(() => {
    const el = stageRef.current;
    if (!analytics || !el) return;
    let timer: number | undefined;
    let done = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (done) return;
      if (entry.intersectionRatio >= 0.6) {
        timer ??= window.setTimeout(() => {
          done = true;
          trackHomeSection(analytics);
          observer.disconnect();
        }, DWELL_MS);
      } else if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
      }
    }, { threshold: [0, 0.6] });
    observer.observe(el);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [analytics]);

  return (
    <section
      data-chapter={id}
      data-ascii-keyframe={keyframe}
      data-iris={armed ? "armed" : undefined}
      data-close={close ? undefined : "false"}
      aria-label={t(label)}
      style={{ "--h": heightMultiplier } as CSSProperties}
      className="relative"
    >
      {/* Anchors land 30% into the pin, where the iris has finished opening,
          not on a shut dial (top of the section in flow mode). */}
      {[id, ...aliases].map((anchor, i) => (
        <span key={anchor} id={anchor} data-chapter-anchor={i === 0 ? "" : "alias"} className="chapter-anchor pointer-events-none absolute left-0 h-px w-px" />
      ))}
      <ScrollStage heightMultiplier={heightMultiplier}>
        <div ref={stageRef} className="chapter-stage relative w-full min-h-dvh">
          <PlateFrame station={station} className="inset-x-3 top-[calc(var(--nav-h)+1rem)] bottom-3 sm:inset-x-6 sm:bottom-6" />
          <div className="chapter-iris relative flex min-h-dvh w-full flex-col items-center justify-center px-7 pt-[calc(var(--nav-h)+3.25rem)] pb-14 sm:px-16 sm:pb-16">
            {/* a pane of night inside the frame: the painted sky stays visible
                through it, but no running text ever sits on a gold cloud.
                Part of the iris, so the aperture opens onto night. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 top-[calc(var(--nav-h)+1rem)] bottom-3 bg-[radial-gradient(ellipse_60%_64%_at_50%_54%,rgba(11,16,36,0.9),rgba(11,16,36,0.76)_58%,rgba(11,16,36,0.34))] sm:inset-x-6 sm:bottom-6" />
            <div className="relative flex w-full flex-col items-center">{children}</div>
          </div>
          <svg aria-hidden="true" viewBox="-100 -100 200 200" className="chapter-rim pointer-events-none absolute top-1/2 left-1/2 size-[200px] -translate-1/2 overflow-visible text-primary" fill="none" stroke="currentColor">
            <circle r="100" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <circle r="97" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            {Array.from({ length: 72 }, (_, i) => {
              const a = (i / 72) * Math.PI * 2;
              const r1 = i % 6 ? 101.5 : 103;
              return <path key={i} d={`M${(Math.cos(a) * 100).toFixed(2)} ${(Math.sin(a) * 100).toFixed(2)}L${(Math.cos(a) * r1).toFixed(2)} ${(Math.sin(a) * r1).toFixed(2)}`} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />;
            })}
          </svg>
          <PhaseDial lit={PHASE_STATIONS[station]} numeral={numeral} label={t(label)} />
        </div>
      </ScrollStage>
    </section>
  );
}
