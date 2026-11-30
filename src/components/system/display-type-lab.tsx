import {
  Ballet,
  Cinzel_Decorative,
  Cormorant_Garamond,
  Federant,
  Kalnia_Glaze,
  Monsieur_La_Doulaise,
  Pinyon_Script,
} from "next/font/google";

import { GildedFrame, IlluminatedInitial } from "@/components/ornament";

// Loaded only by this /system module, so none of them reach a public page.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300"], style: ["normal", "italic"] });
const ballet = Ballet({ subsets: ["latin"], axes: ["opsz"] });
const kalniaGlaze = Kalnia_Glaze({ subsets: ["latin"], weight: ["500"] });
const doulaise = Monsieur_La_Doulaise({ subsets: ["latin"], weight: "400" });
const cinzelDeco = Cinzel_Decorative({ subsets: ["latin"], weight: ["400", "700"] });
const federant = Federant({ subsets: ["latin"], weight: "400" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400" });

const FACES = [
  { name: "Ballet", note: "Nouveau swash script with an optical-size axis", cls: ballet.className, art: "text-[1.05em]", init: "text-[5rem] translate-y-[0.06em]" },
  { name: "Monsieur La Doulaise", note: "copperplate flourish, the most ornate", cls: doulaise.className, art: "text-[1.25em]", init: "text-[5.5rem] translate-y-[0.1em]" },
  { name: "Pinyon Script", note: "engraver's script, quieter", cls: pinyon.className, art: "text-[0.95em]", init: "text-[4.6rem] translate-y-[0.05em]" },
  { name: "Kalnia Glaze", note: "colour font with its own ornamental glaze layer", cls: kalniaGlaze.className, art: "text-[0.86em] not-italic", init: "text-[4rem]", glaze: true },
  { name: "Cinzel Decorative", note: "classical caps with Deco swashes", cls: cinzelDeco.className, art: "text-[0.78em] not-italic", init: "text-[3.8rem] font-bold" },
  { name: "Federant", note: "Art Nouveau poster caps", cls: federant.className, art: "text-[0.86em] not-italic", init: "text-[4rem]" },
] as const;

/**
 * /system panel: the hero title as two faces (TASK-overture-plate.md §4), and
 * the same artistic faces as illuminated initials, which is the one place they
 * live on the site.
 */
export function DisplayTypeLab() {
  return (
    <GildedFrame as="section" crest className="mx-auto max-w-6xl" bodyClassName="space-y-12 p-6 sm:p-12">
      <header className="space-y-2">
        <p className="font-caps text-[12px] tracking-[0.2em] text-primary uppercase">Display lab · two faces in the title</p>
        <p className="max-w-2xl text-sm text-muted-foreground">
          The artistic word is set in each candidate and the rest stays in Cormorant Light. Below each title, the same face appears as an illuminated initial.
        </p>
      </header>
      <ol className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
        {FACES.map((f, i) => (
          <li key={f.name} className="space-y-5">
            <p className="font-caps text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
              {String.fromCharCode(65 + i)} · {f.name} <span className="normal-case tracking-normal">— {f.note}</span>
            </p>
            <p className={`${cormorant.className} text-[clamp(2.4rem,5vw,3.6rem)] leading-[0.95] font-light text-foreground`}>
              <span className={`${f.cls} ${f.art} ${"glaze" in f ? "text-primary" : "foil-text"} pr-[0.08em]`}>Art,</span> engineered
              <br />
              for the web.
            </p>
            <div className="flex items-start gap-4">
              <IlluminatedInitial letter="M" fontClassName={f.cls} letterClassName={f.init} />
              <p className={`${cormorant.className} pt-1 text-xl leading-snug font-light text-foreground/90`}>
                <span className="sr-only">M</span>ost sites are built. A few are made, by someone who drew them before they coded them.
              </p>
            </div>
          </li>
        ))}
      </ol>
    </GildedFrame>
  );
}
