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

/**
 * Phase 0 style tile for the "Illuminated" rebrand (TASK-rebrand-illuminated.md).
 *
 * Self-contained on purpose: the palette lives in this file's own constants
 * and the fonts are loaded only by this module, so nothing here changes the
 * live site's tokens until Phase 1 promotes what Benito approves. Server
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

// ── Ornament (prototypes; Phase 1 promotes the approved ones) ───────────────
/** Four-point star, the refs' sparkle. Unit size 20. */
function Sparkle({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="-10 -10 20 20" width={size} height={size} aria-hidden="true" className={className}>
      <path d="M0-10C.8-2.4 2.4-.8 10 0 2.4.8.8 2.4 0 10-.8 2.4-2.4.8-10 0-2.4-.8-.8-2.4 0-10Z" fill="currentColor" />
    </svg>
  );
}

/** Deco dividers, after the 22-piece set in ref d4f1f5e…. Width-fluid, fixed height. */
function DecoDivider({ variant }: { variant: "diamond" | "fan" | "chevron" }) {
  return (
    <svg viewBox="0 0 320 28" className="h-7 w-full max-w-80" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      {variant === "diamond" && (
        <>
          <path d="M8 14H136M184 14H312M24 10H128M192 10H296M24 18H128M192 18H296" />
          <path d="M160 2 172 14 160 26 148 14Z M160 7 167 14 160 21 153 14Z" />
          <path d="M136 14 148 14M172 14 184 14" />
          <circle cx="8" cy="14" r="2" fill="currentColor" />
          <circle cx="312" cy="14" r="2" fill="currentColor" />
        </>
      )}
      {variant === "fan" && (
        <>
          <path d="M16 20H130M190 20H304M40 24H140M180 24H280" />
          <path d="M130 20A30 30 0 0 1 190 20" />
          <path d="M160 20 160 4M160 20 146 7M160 20 174 7M160 20 136 13M160 20 184 13" />
          <circle cx="16" cy="20" r="1.8" fill="currentColor" />
          <circle cx="304" cy="20" r="1.8" fill="currentColor" />
        </>
      )}
      {variant === "chevron" && (
        <>
          <path d="M4 14H120M200 14H316" />
          <path d="M120 14 132 6H188L200 14 188 22H132Z" />
          <path d="M140 14 148 9 156 14 148 19ZM164 14 172 9 180 14 172 19Z" />
          <path d="M104 8 112 14 104 20M216 8 208 14 216 20" />
        </>
      )}
    </svg>
  );
}

/** Half sunburst with alternating ray lengths, after refs 6a09996… and fb3b214…. */
function Sunburst({ className }: { className?: string }) {
  const rays = Array.from({ length: 25 }, (_, i) => {
    const a = Math.PI + (i / 24) * Math.PI;
    const r0 = 30;
    const r1 = i % 2 === 0 ? 78 : 58;
    return `M${(100 + Math.cos(a) * r0).toFixed(1)} ${(90 + Math.sin(a) * r0).toFixed(1)}L${(100 + Math.cos(a) * r1).toFixed(1)} ${(90 + Math.sin(a) * r1).toFixed(1)}`;
  }).join("");
  return (
    <svg viewBox="0 0 200 96" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <path d={rays} />
      <path d="M74 90A26 26 0 0 1 126 90" />
      <path d="M10 90H190M30 94H170" />
    </svg>
  );
}

/**
 * One phase of a waxing moon. `lit` is the illuminated fraction, 0 (new) to
 * 1 (full); the terminator is an ellipse whose x-radius is r·|1 − 2·lit|,
 * bulging toward the lit limb while it's a crescent and away once gibbous.
 */
function MoonPhase({ lit, size = 44 }: { lit: number; size?: number }) {
  const r = 20;
  const rx = Math.abs(1 - 2 * lit) * r;
  const sweep = lit > 0.5 ? 1 : 0;
  return (
    <svg viewBox="-22 -22 44 44" width={size} height={size} aria-hidden="true">
      <circle r={r} fill={INK.royal} stroke="currentColor" strokeWidth="0.8" />
      {lit > 0 && <path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${sweep} 0 ${-r}Z`} fill="currentColor" />}
    </svg>
  );
}

/**
 * Tarot-card plate: double rule, an arch-topped window, corner knots and a
 * crest, after the moth card (image copy.png) and the Coco Breeze arches.
 * Fixed aspect so the arch never distorts.
 */
function TarotPlate({ numeral, title, material, year }: { numeral: string; title: string; material: string; year: string }) {
  return (
    <div className="relative aspect-[300/460] w-[240px] shrink-0 sm:w-[260px]" style={{ color: INK.gold }}>
      <svg viewBox="0 0 300 460" className="absolute inset-0 size-full" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="8" y="8" width="284" height="444" />
        <rect x="16" y="16" width="268" height="428" strokeWidth="0.6" />
        {/* arch window */}
        <path d="M44 372V150A106 106 0 0 1 256 150V372Z" fill={INK.royal} fillOpacity="0.55" />
        <path d="M52 364V152A98 98 0 0 1 248 152V364Z" strokeWidth="0.5" />
        {/* title band */}
        <path d="M30 392H270M30 428H270M30 392V428M270 392V428" />
        {/* corner knots */}
        {[
          [16, 16, 1, 1],
          [284, 16, -1, 1],
          [16, 444, 1, -1],
          [284, 444, -1, -1],
        ].map(([x, y, sx, sy]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y + sy * 26}A26 26 0 0 ${sx * sy > 0 ? 0 : 1} ${x + sx * 26} ${y}`} strokeWidth="0.8" />
        ))}
        {/* crest */}
        <path d="M150 30 158 40 150 50 142 40Z" fill="currentColor" />
        <path d="M110 40H136M164 40H190" />
        {/* small sun at the foot of the arch */}
        <path d="M128 372A22 22 0 0 1 172 372" />
        {Array.from({ length: 9 }, (_, i) => {
          const a = Math.PI + ((i + 1) / 10) * Math.PI;
          return <path key={i} d={`M${150 + Math.cos(a) * 26} ${372 + Math.sin(a) * 26}L${150 + Math.cos(a) * 36} ${372 + Math.sin(a) * 36}`} strokeWidth="0.8" />;
        })}
        {/* stars in the window */}
        <path d="M150 112C150.6 120 152 121.4 160 122 152 122.6 150.6 124 150 132 149.4 124 148 122.6 140 122 148 121.4 149.4 120 150 112Z" fill="currentColor" stroke="none" />
        <circle cx="104" cy="170" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="200" cy="150" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="186" cy="230" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="96" cy="260" r="1" fill="currentColor" stroke="none" />
      </svg>
      <div className="absolute inset-x-0 top-[17%] text-center">
        <p className={`${cormorant.className} text-5xl font-light`} style={{ color: INK.sheen }}>{numeral}</p>
      </div>
      <div className="absolute inset-x-0 top-[52%] text-center">
        <p className={`${cormorant.className} text-2xl italic`} style={{ color: INK.parchment }}>{title}</p>
        <p className={`${aboreto.className} mt-2 text-[10px] tracking-[0.3em]`} style={{ color: INK.moonlit }}>{material}</p>
      </div>
      <p className={`${aboreto.className} absolute inset-x-0 top-[87.4%] text-center text-[11px] tracking-[0.4em]`} style={{ color: INK.gold }}>{year}</p>
    </div>
  );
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
          <Label>Phase 0 · Style tile · for approval</Label>
          <Sparkle size={10} />
        </div>
        <h2 id="illuminated-tile" className={`${cormorant.className} text-5xl font-light sm:text-7xl`}>
          <span className="italic" style={{ color: INK.gold }}>Illuminated</span>
        </h2>
        <p className={`${commissioner.className} mx-auto max-w-xl text-[15px] leading-[1.7]`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>
          Gold leaf for the art, engraving for the precision. Nothing on this tile is live yet. It
          is scoped to this section so the site keeps its current tokens until Phase 1.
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

      {/* Plate + controls */}
      <div className="grid items-center justify-items-center gap-10 sm:grid-cols-[auto_1fr] sm:justify-items-start">
        <TarotPlate numeral="I" title="Lunares" material="PAINT" year="MMXXVI" />
        <div className="space-y-6">
          <Label>Plate · controls</Label>
          <p className={`${cormorant.className} text-3xl font-light leading-tight`}>
            Every project a plate; the work is the argument.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#illuminated-tile"
              className={`${aboreto.className} inline-flex h-11 items-center gap-2 px-6 text-[11px] tracking-[0.28em] outline-offset-4 focus-visible:outline-2`}
              style={{ background: `linear-gradient(180deg, ${INK.sheen}, ${INK.gold} 55%, ${INK.shadow})`, color: INK.night, outlineColor: INK.sheen }}
            >
              <Sparkle size={9} /> Commission a piece
            </a>
            <a
              href="#illuminated-tile"
              className={`${aboreto.className} inline-flex h-11 items-center border px-6 text-[11px] tracking-[0.28em] outline-offset-4 focus-visible:outline-2`}
              style={{ borderColor: INK.gold, color: INK.gold, outlineColor: INK.sheen }}
            >
              See the work
            </a>
          </div>
          <p className={`${commissioner.className} text-[12.5px] leading-relaxed`} style={{ color: INK.moonlit, fontVariationSettings: '"FLAR" 70' }}>
            The gold CTA is the only filled gold on a screen. Focus rings are sheen, offset so they
            read against the foil. Arches and chamfers are drawn, not border-radius.
          </p>
        </div>
      </div>
    </section>
  );
}
