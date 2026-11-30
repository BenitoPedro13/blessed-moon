"use client";

import type { CSSProperties, PointerEvent } from "react";

import { ChapterEyebrow, ChapterHeading, ChapterLink } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import Link from "@/components/localized-link";
import { TarotPlate, type TarotGlyph, type TarotWindow } from "@/components/ornament";
import { useSound } from "@/components/sound-provider";
import { STUDIO_PROJECTS } from "@/lib/studio-data";

/** The four art-led plates, in copy.md's order. Each card is its own: the
 * window shape, a wash from the project's world, a glyph by the numeral, and
 * a portrait capture of the live site (`plate.webp`, taken for the arch rather
 * than cropped from a landscape cover), which plays as a short loop of the
 * site while the card is on stage (`plate.mp4`). `material` is new copy. */
const PLATES: { slug: string; numeral: string; material: string; shape: TarotWindow; tint: string; glyph: TarotGlyph; position: string }[] = [
  { slug: "lunares", numeral: "I", material: "paint", shape: "round", tint: "#5a3d8f", glyph: "crescent", position: "50% 62%" },
  { slug: "desmolde", numeral: "II", material: "paper & tear", shape: "pointed", tint: "#8f2a22", glyph: "tear", position: "50% 50%" },
  { slug: "mos-rio-2027", numeral: "III", material: "plaster & spray", shape: "ogee", tint: "#167a74", glyph: "drips", position: "50% 32%" },
  { slug: "mario-carvalho", numeral: "IV", material: "ink & forest", shape: "porthole", tint: "#2f5e3c", glyph: "leaf", position: "50% 22%" },
];

/** Pointer tilt: writes four CSS variables on the link and lets CSS do the
 * rest (`.tarot-tilt`, `.tarot-sheen`, globals.css). An event handler, not a
 * frame loop: the browser already coalesces pointermove to one per frame. */
function tilt(e: PointerEvent<HTMLAnchorElement>) {
  if (e.pointerType === "touch") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
  el.style.setProperty("--rx", `${((0.5 - y) * 9).toFixed(2)}deg`);
  el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
}
function untilt(e: PointerEvent<HTMLAnchorElement>) {
  for (const p of ["--rx", "--ry", "--mx", "--my"]) e.currentTarget.style.removeProperty(p);
}

/**
 * Chapter II, the main argument: the four plates dealt as a tarot spread,
 * fanned on an arc. Under the pointer a card tilts toward it, catches the
 * light where the pointer is, and is drawn out of the fan; each is a link to
 * its case study.
 */
export function TheWork() {
  const { t } = useI18n();
  const { playHover, playClick } = useSound();
  return (
    <div className="flex w-full max-w-6xl flex-col items-center text-center">
      <div data-part="head" className="flex flex-col items-center">
        <ChapterEyebrow numeral="II" label="The Work" />
        <ChapterHeading text="Worlds, not templates." className="mt-4" size="md" />
        <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-pretty text-foreground/85">{t("Every project starts by finding what the site is made of: paint, paper, plaster, a forest.")}</p>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:mt-9 lg:grid-cols-4 lg:gap-x-4">
        {PLATES.map((plate, i) => {
          const project = STUDIO_PROJECTS.find((p) => p.slug === plate.slug);
          if (!project) return null;
          return (
            <li key={plate.slug} data-part="body" className="tarot-slot relative" style={{ "--i": i } as CSSProperties}>
              <Link
                href={`/work/${plate.slug}`}
                onMouseEnter={playHover}
                onClick={playClick}
                onPointerMove={tilt}
                onPointerLeave={untilt}
                aria-label={`${project.title}: ${t(project.tagline)}`}
                className="tarot-link block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <div className="tarot-fan">
                  <div className="tarot-tilt relative">
                    <TarotPlate
                      numeral={plate.numeral}
                      title={project.title}
                      material={t(plate.material)}
                      shape={plate.shape}
                      tint={plate.tint}
                      glyph={plate.glyph}
                      image={{ src: `/projects/${plate.slug}/plate.webp`, video: `/projects/${plate.slug}/plate.mp4`, position: plate.position, sizes: "(min-width: 1024px) 250px, 45vw" }}
                      className="w-[min(42vw,14rem)] lg:w-[clamp(13rem,16.4vw,15.25rem)]"
                    />
                    <div aria-hidden="true" className="tarot-sheen pointer-events-none absolute" style={{ inset: "1.74% 2.67%" }} />
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <div data-part="foot" className="mt-8">
        <ChapterLink href="/work">{t("All work")}</ChapterLink>
      </div>
    </div>
  );
}
