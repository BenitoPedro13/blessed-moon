import {
  Aboreto,
  Albert_Sans,
  Bodoni_Moda,
  Commissioner,
  Cormorant_Garamond,
  Federo,
  Gloock,
  Hanken_Grotesk,
  Marcellus_SC,
} from "next/font/google";
import type { CSSProperties, ReactNode } from "react";

import Image from "next/image";

import { PlateFrame } from "@/components/chapter/plate-frame";
import { ArchPanel, Cartouche, DecoDivider, FrontispieceFrame, MoonPhase, PhaseRing, PhaseRule, Sparkle, Sunburst, TarotPlate, Versal } from "@/components/ornament";

/**
 * The "Illuminated" style tile (TASK-rebrand-illuminated.md, Phase 0), now
 * also the /system panel for the ornament library (src/components/ornament,
 * TASK-illuminated-foundations.md). Pairing A is live site-wide; B and C are
 * loaded only by this module so they can still be compared. Server
 * component, no client JS: every ornament is static SVG.
 */

// ── Type pairings (free, verified present in next/font's Google data) ────────
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], display: "swap" });
const aboreto = Aboreto({ subsets: ["latin"], weight: "400", display: "swap" });
const commissioner = Commissioner({ subsets: ["latin"], axes: ["FLAR", "VOLM"], display: "swap" });

const bodoni = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"], display: "swap" });
const federo = Federo({ subsets: ["latin"], weight: "400", display: "swap" });
const albert = Albert_Sans({ subsets: ["latin"], display: "swap" });

const gloock = Gloock({ subsets: ["latin"], weight: "400", display: "swap" });
const marcellus = Marcellus_SC({ subsets: ["latin"], weight: "400", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

// ── Palette ──────────────────────────────────────────────────────────────────
const INK = {
  night: "#0B1024",
  royal: "#112250",
  sapphire: "#3C507D",
  gold: "#D9B56A",
  sheen: "#F3DFA2",
  shadow: "#8A6A2F",
  parchment: "#F2EADB",
  moonlit: "#A9B3CC",
  nebula: "#5B3FA8",
} as const;

const SWATCHES: { name: string; hex: string; role: string; text: boolean }[] = [
  { name: "Night ink", hex: INK.night, role: "ground", text: false },
  { name: "Royal", hex: INK.royal, role: "surfaces, plates", text: false },
  { name: "Sapphire", hex: INK.sapphire, role: "edges, hairlines", text: false },
  { name: "Gold", hex: INK.gold, role: "the only warm hue: line, CTA, focus", text: true },
  { name: "Sheen", hex: INK.sheen, role: "foil highlight", text: true },
  { name: "Shadow", hex: INK.shadow, role: "foil shadow, never text", text: false },
  { name: "Parchment", hex: INK.parchment, role: "text", text: true },
  { name: "Moonlit", hex: INK.moonlit, role: "muted text", text: true },
  { name: "Nebula", hex: INK.nebula, role: "atmosphere only", text: false },
];

function luminance(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// ── Layout helpers ───────────────────────────────────────────────────────────
function Label({ children }: { children: ReactNode }) {
  return <p className={`${aboreto.className} text-[10px] tracking-[0.32em]`} style={{ color: INK.gold }}>{children}</p>;
}

/** Grain + nebula so large navy areas are never flat (refs rule 4). */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const GROUND: CSSProperties = {
  backgroundColor: INK.night,
  backgroundImage: `${GRAIN}, radial-gradient(60% 40% at 85% 10%, ${INK.nebula}40, transparent 70%), radial-gradient(50% 35% at 10% 90%, ${INK.royal}, transparent 70%)`,
  color: INK.parchment,
};

const PAIRINGS = [
  {
    key: "A",
    name: "Atlas",
    note: "Recommended. Cormorant's light italic is the nearest free relative of the Anchika and Regalia refs; Aboreto carries the Deco caps; Commissioner's FLAR axis flares the body's stroke ends, a quiet Nouveau echo inside running text.",
    display: cormorant.className,
    caps: aboreto.className,
    body: commissioner.className,
    bodyStyle: { fontVariationSettings: '"FLAR" 70, "VOLM" 0' } as CSSProperties,
    displayStyle: { fontWeight: 300 } as CSSProperties,
    faces: "Cormorant Garamond · Aboreto · Commissioner (FLAR 70)",
  },
  {
    key: "B",
    name: "Deco",
    note: "Most Art Deco. Bodoni Moda at a large optical size has the hairline contrast of the posters; Federo is a 1920s geometric caps face. Colder and more fashion-house.",
    display: bodoni.className,
    caps: federo.className,
    body: albert.className,
    bodyStyle: {} as CSSProperties,
    displayStyle: { fontWeight: 400, fontVariationSettings: '"opsz" 96' } as CSSProperties,
    faces: "Bodoni Moda (opsz 96) · Federo · Albert Sans",
  },
  {
    key: "C",
    name: "Herald",
    note: "Warmest and heaviest. Gloock is a soft, inky display serif; Marcellus SC is carved inscription caps. Reads as a book jacket more than a poster.",
    display: gloock.className,
    caps: marcellus.className,
    body: hanken.className,
    bodyStyle: {} as CSSProperties,
    displayStyle: {} as CSSProperties,
    faces: "Gloock · Marcellus SC · Hanken Grotesk",
  },
];

const PHASES = [
  { lit: 0, step: "Arrival" },
  { lit: 0.22, step: "Listen" },
  { lit: 0.5, step: "Find the material" },
  { lit: 0.78, step: "Build in slices" },
  { lit: 1, step: "Launch & keep alive" },
];

export function IlluminatedStyleTile() {
  return (
    <section
      aria-labelledby="illuminated-tile"
      data-illuminated-tile
      className="relative -mx-7 space-y-14 px-7 py-14 sm:mx-0 sm:px-10"
      style={GROUND}
    >
      {/* Header */}
      <header className="space-y-4 text-center">
        <div className="flex items-center justify-center gap-3" style={{ color: INK.gold }}>
          <Sparkle size={10} />
          <Label>Style tile · ornament library</Label>
          <Sparkle size={10} />
        </div>
        <h2 id="illuminated-tile" className={`${cormorant.className} text-5xl font-light sm:text-7xl`}>
          <span className="italic" style={{ color: INK.gold }}>Illuminated</span>
        </h2>
        <p className={`${commissioner.className} mx-auto max-w-xl text-[15px] leading-[1.7]`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>
          Gold leaf for the art, engraving for the precision. The palette, pairing A and the
          ornament below are the live system; pairings B and C stay here for comparison.
        </p>
        <div className="flex justify-center" style={{ color: INK.gold }}>
          <DecoDivider variant="diamond" />
        </div>
      </header>

      {/* Palette */}
      <div className="space-y-5">
        <Label>Palette · contrast on night ink</Label>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SWATCHES.map((s) => {
            const ratio = contrast(s.hex, INK.night);
            return (
              <li key={s.hex} className="border p-3" style={{ borderColor: `${INK.sapphire}99`, background: `${INK.night}cc` }}>
                <div className="h-14 w-full" style={{ background: s.hex, boxShadow: `inset 0 0 0 1px ${INK.sapphire}` }} />
                <p className={`${cormorant.className} mt-3 text-lg`}>{s.name}</p>
                <p className="font-mono text-[10.5px]" style={{ color: INK.moonlit }}>{s.hex}</p>
                <p className={`${commissioner.className} mt-1 text-[11.5px] leading-snug`} style={{ color: INK.moonlit }}>{s.role}</p>
                {s.text && (
                  <p className="mt-1 font-mono text-[10.5px]" style={{ color: ratio >= 4.5 ? INK.sheen : "#ff8a8a" }}>
                    {ratio.toFixed(1)}:1 {ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "fails"}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Type lab */}
      <div className="space-y-5">
        <Label>Type · three free pairings</Label>
        <div className="grid gap-5 lg:grid-cols-3">
          {PAIRINGS.map((p) => (
            <article key={p.key} className="flex flex-col gap-4 border p-6" style={{ borderColor: p.key === "A" ? INK.gold : `${INK.sapphire}aa`, background: `${INK.royal}66` }}>
              <div className="flex items-baseline justify-between">
                <p className={`${p.caps} text-[11px] tracking-[0.3em]`} style={{ color: INK.gold }}>{p.key} · {p.name}</p>
                {p.key === "A" && <Sparkle size={12} className="text-[#D9B56A]" />}
              </div>
              <p className={`${p.caps} text-[11px] tracking-[0.35em]`} style={{ color: INK.moonlit }}>I · Manifesto</p>
              <h3 className={`${p.display} text-[2.6rem] leading-[1.02]`} style={p.displayStyle}>
                Art, engineered <em style={{ color: INK.gold }}>for the web.</em>
              </h3>
              <p className={`${p.body} text-[14.5px] leading-[1.7]`} style={{ color: `${INK.parchment}d9`, ...p.bodyStyle }}>
                Most of the web is assembled. Some of it is made: a world with its own light, its
                own material, its own reason to be remembered.
              </p>
              <p className="font-mono text-[10px] tracking-wide" style={{ color: INK.moonlit }}>{p.faces}</p>
              <p className={`${commissioner.className} mt-auto border-t pt-4 text-[12px] leading-relaxed`} style={{ borderColor: `${INK.sapphire}88`, color: INK.moonlit }}>{p.note}</p>
            </article>
          ))}
        </div>
        <p className={`${commissioner.className} text-[12.5px]`} style={{ color: INK.moonlit }}>
          Paid faces (Dreams Mount, NEWMOON) are trialled from a gitignored <code className="font-mono">fonts-trial/</code> folder in Phase 1, and never committed or deployed.
        </p>
      </div>

      {/* Ornament */}
      <div className="space-y-6">
        <Label>Ornament · gold is line, not fill</Label>
        <div className="grid items-center gap-8 sm:grid-cols-2" style={{ color: INK.gold }}>
          <div className="space-y-5">
            <DecoDivider variant="diamond" />
            <DecoDivider variant="fan" />
            <DecoDivider variant="chevron" />
          </div>
          <div className="flex flex-col items-center gap-4">
            <Sunburst className="w-56" />
            <div className="flex items-center gap-5">
              <Sparkle size={8} />
              <Sparkle size={14} />
              <Sparkle size={22} />
              <Sparkle size={14} />
              <Sparkle size={8} />
            </div>
          </div>
        </div>
      </div>

      {/* Motif */}
      <div className="space-y-5">
        <Label>Motif · the moon waxes as the page is read</Label>
        <ol className="grid grid-cols-5 gap-2" style={{ color: INK.gold }}>
          {PHASES.map((ph) => (
            <li key={ph.lit} className="flex flex-col items-center gap-3 text-center">
              <MoonPhase lit={ph.lit} />
              <span className={`${commissioner.className} text-[11.5px] leading-tight`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>{ph.step}</span>
            </li>
          ))}
        </ol>
        <p className={`${commissioner.className} text-[12.5px]`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>
          New moon on arrival, full at the commission. On the live site this is the 3D moon&rsquo;s light orbiting; these are its flat equivalents for process steps and the fallback.
        </p>
      </div>

      {/* Frontispiece + emblem */}
      <div className="space-y-5">
        <Label>Frontispiece · the hero plate (FrontispieceFrame, PhaseRing, AI medallion)</Label>
        <div className="relative flex h-[420px] items-center justify-center overflow-hidden" style={{ color: INK.gold }}>
          <FrontispieceFrame className="inset-4" />
          <PhaseRing className="w-40">
            <Image src="/art/medallion-sun-moon.webp" alt="" width={720} height={720} className="size-full object-contain" />
          </PhaseRing>
        </div>
        <p className={`${commissioner.className} text-[12.5px]`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>
          The frame is CSS rules plus fixed-size SVG ornaments, so it never stretches. The ring turns with a stage&rsquo;s scroll progress.
          The medallion is AI-generated (Magnific, Nano Banana 2.1, 30 Nov 2026) and awaiting Benito&rsquo;s approval.
        </p>
      </div>

      {/* The homepage stage's parts (TASK-illuminated-homepage-chapters.md) */}
      <div className="space-y-6">
        <Label>Stage · plate frame, rack, versal, spread</Label>
        <div className="relative h-[300px] overflow-hidden" style={{ color: INK.gold }}>
          <PlateFrame station={3} className="inset-x-4 top-8 bottom-6" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className={`${cormorant.className} text-5xl font-light`} style={{ color: INK.moonlit }}>
              <Versal letter="W" className="text-[1.32em] leading-none" />
              orlds, not templates.
            </h3>
          </div>
        </div>
        <PhaseRule current={4} className="w-80" />
        <div className="flex flex-wrap items-end gap-6">
          <TarotPlate numeral="I" title="Round" material="arch" shape="round" glyph="crescent" tint="#5a3d8f" className="w-40" />
          <TarotPlate numeral="II" title="Pointed" material="arch" shape="pointed" glyph="tear" tint="#8f2a22" className="w-40" />
          <TarotPlate numeral="III" title="Ogee" material="arch" shape="ogee" glyph="drips" tint="#167a74" className="w-40" />
          <TarotPlate numeral="IV" title="Porthole" material="window" shape="porthole" glyph="leaf" tint="#2f5e3c" className="w-40" />
          <ArchPanel className="w-48" emblem={<Sunburst rays={17} className="w-[80%]" />}>
            <p className={`${cormorant.className} text-xl italic`} style={{ color: INK.moonlit }}>Arch panel</p>
          </ArchPanel>
        </div>
        <p className={`${commissioner.className} text-[12.5px] leading-relaxed`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>
          On the homepage these are one machine: the frame&rsquo;s rules run out from the crest rack and the foot gear train,
          the corner scrolls turn and lock, and the rack&rsquo;s carriage steps one station per chapter (HomeStage, CSS off
          --stage-progress). Static here, since nothing drives them. Cards on the homepage also play a short loop of the live
          site (PlateVideo) while on stage.
        </p>
      </div>

      {/* Plate + controls */}
      <div className="grid items-center justify-items-center gap-10 sm:grid-cols-[auto_1fr] sm:justify-items-start">
        <TarotPlate numeral="I" title="Lunares" material="Paint" footer="MMXXVI" />
        <div className="space-y-6">
          <Label>Plate · controls</Label>
          <p className={`${cormorant.className} text-3xl font-light leading-tight`}>
            Every project a plate; the work is the argument.
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-6">
            <Cartouche href="/contact" size="lg">Commission a piece</Cartouche>
            <Cartouche href="/work" variant="line">See the work</Cartouche>
            <Cartouche href="/contact" size="sm">Start a project</Cartouche>
          </div>
          <p className={`${commissioner.className} text-[12.5px] leading-relaxed`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>
            The cartouche: an engraved gold plaque with whiplash flourishes, crossed by a band of
            light on hover. The filled one is the only filled gold on a screen; the line one is the
            secondary action. Focus rings are sheen, offset clear of the flourishes.
          </p>
        </div>
      </div>
    </section>
  );
}
