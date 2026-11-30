"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { subscribeFrame } from "@/components/frame-loop";
import { useI18n } from "@/components/locale-provider";
import { PHASE_STATIONS } from "@/components/ornament/phase-rule";
import { trackHomeSection, type HomeSection } from "@/lib/analytics";
import { MOON_DEFAULT, MOON_HERO, setMoonLit } from "@/lib/sky/moon-phase";
import { usePageReducedMotion } from "@/lib/use-page-reduced-motion";

import { PhaseDial } from "./phase-dial";
import { PlateFrame } from "./plate-frame";

export type StageChapter = {
  id: string;
  /** Older anchors that should still land here (e.g. the nav's `#services`). */
  aliases?: string[];
  numeral: string;
  label: string;
  keyframe: number;
  analytics?: HomeSection;
  content: ReactNode;
};

const DWELL_MS = 600;
/** Where in its segment a chapter's anchor lands: past the assembly, so a
 * link arrives on a whole plate, not on the machine mid-change. */
const ANCHOR_AT = 0.32;
/** The ASCII tracker samples the page this far down the viewport (see
 * scroll-morph-stage.tsx), so keyframe markers sit that much lower. */
const ANCHOR_DVH = 35;

/** The sky moon's phase for a station: the Overture (before the stage) is a
 * thin crescent, chapter k is station k + 1 (TASK-moon-bake-off.md). */
function moonFor(station: number) {
  return station === 0 ? MOON_HERO : PHASE_STATIONS[station];
}

const LAYER = "px-7 pt-[calc(var(--nav-h)+3.25rem)] pb-14 sm:px-16 sm:pb-16";
const PANE = "pointer-events-none absolute inset-x-3 top-[calc(var(--nav-h)+1rem)] bottom-3 bg-[radial-gradient(ellipse_62%_66%_at_50%_54%,rgba(11,16,36,0.9),rgba(11,16,36,0.8)_60%,rgba(11,16,36,0.42))] sm:inset-x-6 sm:bottom-6";
const FRAME = "inset-x-3 top-[calc(var(--nav-h)+1rem)] bottom-3 sm:inset-x-6 sm:bottom-6";

/**
 * The homepage body as ONE stage (TASK-illuminated-homepage-chapters.md,
 * third pass). The plate (frame, crest rack, foot train) is pinned once and
 * never leaves; scrolling changes what is mounted in it. Each chapter owns a
 * segment of the pin and an assembly step `--a` computed from its own place
 * in it (`.stage-layer`, globals.css): the outgoing chapter is taken apart,
 * the crest carriage steps one station along the rack, and the incoming one
 * is assembled in the same place. The moon waxes from crescent to full on
 * screen, across the whole page.
 *
 * All motion is CSS off the `--stage-progress` this component writes through
 * frame-loop.ts; JS only tracks which chapter is on stage (for `inert`,
 * analytics) and changes state when that index changes, never per frame.
 *
 * Flow first: the server render, a no-JS visit, reduced motion, and any
 * screen where a chapter can't fit all get the chapters stacked in document
 * flow, each in its own static plate. The pin is only engaged after the
 * client has measured that every chapter fits.
 */
export function HomeStage({ chapters, perChapter = 1 }: { chapters: StageChapter[]; perChapter?: number }) {
  const { t } = useI18n();
  const n = chapters.length;
  const reduceMotion = usePageReducedMotion();
  // null until measured: the stage stays in flow until we know it fits
  const [fits, setFits] = useState<boolean | null>(null);
  const pinned = !reduceMotion && fits === true;
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const wrapperRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const progressRef = useRef(0);
  const stationRef = useRef(-1);

  // the sky moon waxes with the stage; off the homepage it is full again
  useEffect(() => {
    setMoonLit(MOON_HERO);
    return () => setMoonLit(MOON_DEFAULT);
  }, []);

  // Does the tallest chapter fit one viewport? Each layer is measured with the
  // same padding in both modes, so the answer can flip back when the window grows.
  useEffect(() => {
    if (reduceMotion) return;
    function measure() {
      const tallest = Math.max(0, ...layerRefs.current.map((el) => el?.scrollHeight ?? 0));
      setFits(tallest <= window.innerHeight + 1);
    }
    const observer = new ResizeObserver(measure);
    layerRefs.current.forEach((el) => el && observer.observe(el));
    measure();
    window.addEventListener("resize", measure);
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, [reduceMotion, pinned, n]);

  // Pinned: progress through the pin, written to the DOM each frame; the
  // chapter on stage only changes React state at a segment boundary.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!pinned || !wrapper || !inner) return;
    return subscribeFrame({
      read() {
        const rect = wrapper.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        progressRef.current = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      },
      write() {
        const p = progressRef.current;
        inner.style.setProperty("--stage-progress", p.toFixed(4));
        const next = Math.min(n - 1, Math.floor(p * n));
        // the moon steps at a boundary, like the crest carriage: not per frame
        const station = p <= 0 ? 0 : next + 1;
        if (station !== stationRef.current) {
          stationRef.current = station;
          setMoonLit(moonFor(station));
        }
        if (next !== activeRef.current) {
          activeRef.current = next;
          setActive(next);
        }
      },
    });
  }, [pinned, n]);

  // Arriving pinned with a hash (#work): the flow render's target is gone, so
  // land on the marker that replaced it.
  useEffect(() => {
    if (!pinned || !location.hash) return;
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }, [pinned]);

  // `home-section-reached`, once per chapter per view, after a dwell.
  const reported = useRef(new Set<number>());
  useEffect(() => {
    if (!pinned) return;
    const key = chapters[active]?.analytics;
    if (!key || reported.current.has(active)) return;
    const timer = window.setTimeout(() => {
      reported.current.add(active);
      trackHomeSection(key);
    }, DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [pinned, active, chapters]);
  useEffect(() => {
    if (pinned) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const i = layerRefs.current.indexOf(entry.target as HTMLElement);
        // stacked chapters: the one crossing the middle of the screen sets the moon
        if (entry.isIntersecting) setMoonLit(moonFor(i + 1));
        else if (i === 0 && entry.boundingClientRect.top > 0) setMoonLit(MOON_HERO);
        const key = chapters[i]?.analytics;
        if (!entry.isIntersecting || !key || reported.current.has(i)) continue;
        reported.current.add(i);
        trackHomeSection(key);
      }
    }, { rootMargin: "-45% 0px -45% 0px" });
    layerRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [pinned, chapters]);

  if (!pinned) {
    return (
      <div data-home-stage="flow">
        {chapters.map((c, k) => (
          <section
            key={c.id}
            ref={(el) => { layerRefs.current[k] = el; }}
            id={c.id}
            data-ascii-keyframe={c.keyframe}
            aria-label={t(c.label)}
            className={`relative flex min-h-dvh flex-col items-center justify-center ${LAYER}`}
          >
            {c.aliases?.map((alias) => <span key={alias} id={alias} className="absolute top-0 left-0" />)}
            <div aria-hidden="true" className={PANE} />
            <PlateFrame station={k + 1} className={FRAME} />
            <div className="relative flex w-full flex-col items-center">{c.content}</div>
          </section>
        ))}
      </div>
    );
  }

  const span = `(100% - 100dvh)`;
  return (
    <section
      ref={wrapperRef}
      data-home-stage="pinned"
      aria-label={t("Chapters")}
      style={{ "--n": n, height: `calc(${n * perChapter + 1} * var(--stage-pace, 1) * 100dvh)` } as CSSProperties}
      className="relative"
    >
      {chapters.map((c, k) => (
        <div key={`markers-${c.id}`} aria-hidden="true">
          {[c.id, ...(c.aliases ?? [])].map((anchor) => (
            <span key={anchor} id={anchor} style={{ top: `calc(${(k + ANCHOR_AT) / n} * ${span})` }} className="pointer-events-none absolute left-0 h-0 w-0" />
          ))}
          <span data-ascii-keyframe={c.keyframe} style={{ top: `calc(${(k + ANCHOR_AT) / n} * ${span} + ${ANCHOR_DVH}dvh)` }} className="pointer-events-none absolute left-0 h-0 w-0" />
        </div>
      ))}
      <div ref={innerRef} style={{ "--stage-progress": 0 } as CSSProperties} className="sticky top-0 h-dvh overflow-hidden">
        <div className="stage-root relative h-full w-full">
          <div aria-hidden="true" className={`stage-pane ${PANE}`} />
          {chapters.map((c, k) => (
            <div
              key={c.id}
              ref={(el) => { layerRefs.current[k] = el; }}
              role="region"
              aria-label={t(c.label)}
              // only the chapter on stage is in the tab order and the accessibility tree
              inert={k !== active}
              data-last={k === n - 1 ? "" : undefined}
              style={{ "--k": k } as CSSProperties}
              className={`stage-layer absolute inset-0 flex flex-col items-center justify-center ${LAYER}`}
            >
              <div className="relative flex w-full flex-col items-center">{c.content}</div>
            </div>
          ))}
          <PlateFrame station={1} className={FRAME} />
          <PhaseDial lit={PHASE_STATIONS[1]} numeral={chapters[0].numeral} label={t(chapters[0].label)} />
        </div>
      </div>
    </section>
  );
}
