"use client";

import { ChapterEyebrow, ChapterHeading, ChapterLink } from "@/components/chapter/chapter-heading";
import { useI18n } from "@/components/locale-provider";
import Link from "@/components/localized-link";
import { TarotPlate } from "@/components/ornament";
import { useSound } from "@/components/sound-provider";
import { STUDIO_PROJECTS } from "@/lib/studio-data";

/** The four art-led plates, in copy.md's order. `material` is new copy (one
 * or two words); `position` is the cover's focal point inside the arch. */
const PLATES = [
  { slug: "lunares", numeral: "I", material: "paint", position: "13% 50%" },
  { slug: "desmolde", numeral: "II", material: "paper & tear", position: "50% 52%" },
  { slug: "mos-rio-2027", numeral: "III", material: "plaster & spray", position: "76% 50%" },
  { slug: "mario-carvalho", numeral: "IV", material: "ink & forest", position: "2% 50%", src: "/projects/mario-carvalho/promise.png" },
] as const;

/**
 * Chapter II, the main argument: four arched tarot plates, each holding the
 * project's own cover, each a link to its case study. Hover lifts the card on
 * the machine easing, like a plate drawn from a rack (`.tarot-link`).
 */
export function TheWork() {
  const { t } = useI18n();
  const { playHover, playClick } = useSound();
  return (
    <div className="flex w-full max-w-6xl flex-col items-center text-center">
      <ChapterEyebrow numeral="II" label="The Work" />
      <ChapterHeading text="Worlds, not templates." className="mt-4" size="md" />
      <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-foreground/80">{t("Every project starts by finding what the site is made of: paint, paper, plaster, a forest.")}</p>
      <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
        {PLATES.map((plate) => {
          const project = STUDIO_PROJECTS.find((p) => p.slug === plate.slug);
          if (!project) return null;
          return (
            <li key={plate.slug}>
              <Link
                href={`/work/${plate.slug}`}
                onMouseEnter={playHover}
                onClick={playClick}
                aria-label={`${project.title}: ${t(project.tagline)}`}
                className="tarot-link block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <TarotPlate
                  numeral={plate.numeral}
                  title={project.title}
                  material={t(plate.material)}
                  image={{ src: "src" in plate ? plate.src : project.cover.src, position: plate.position, sizes: "(min-width: 1024px) 240px, 45vw" }}
                  className="w-[min(42vw,14rem)] lg:w-[clamp(13rem,16.8vw,15.5rem)]"
                />
              </Link>
            </li>
          );
        })}
      </ul>
      <ChapterLink href="/work" className="mt-7">{t("All work")}</ChapterLink>
    </div>
  );
}
