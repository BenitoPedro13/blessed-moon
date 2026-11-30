import { Sparkle } from "@/components/ornament";
import { gearPath } from "@/components/ornament/gear";
import { PhaseRule } from "@/components/ornament/phase-rule";

/** The foot's drive train: a 12-tooth gear between two 7-tooth pinions. Pitch
 * radii 8.5 and 5 put the pinions 13.5 off centre, so the teeth mesh. */
const FOOT_GEAR = gearPath(12, 7.6, 9.6);
const FOOT_PINION = gearPath(7, 4, 6);

/** Top-left corner: a Nouveau scroll curling in from the corner, a leaf, a
 * foil boss. The other three corners mirror it on their wrapper, so the
 * latch turn (`.frame-latch`, about the boss) stays the same in every corner. */
function CornerScroll({ mirror, className }: { mirror?: string; className: string }) {
  return (
    <div className={`absolute size-16 sm:size-24 ${className}`} style={mirror ? { transform: mirror } : undefined}>
      <svg viewBox="0 0 96 96" aria-hidden="true" className="frame-latch size-full text-primary" fill="none" stroke="currentColor">
        <path d="M10 88C10 44 44 10 88 10" strokeWidth="0.8" />
        <path d="M10 62C12 34 34 12 62 10" strokeWidth="0.5" />
        {/* the whiplash: out of the corner, into a spiral */}
        <path d="M10 10C30 12 40 22 40 34C40 44 32 48 26 44C20 40 22 32 28 32C32 32 33 37 30 38" strokeWidth="0.9" />
        <path d="M10 10C12 30 22 40 34 40" strokeWidth="0.7" />
        <path d="M44 22C52 16 60 18 62 24C56 22 50 24 44 22Z" fill="currentColor" stroke="none" />
        <path d="M22 44C16 52 18 60 24 62C22 56 24 50 22 44Z" fill="currentColor" stroke="none" />
        <circle cx="10" cy="10" r="3.4" fill="currentColor" stroke="none" />
        <circle cx="88" cy="10" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="10" cy="88" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}

/** A frame rule: a CSS border (never a stretched SVG), scaled from `origin`
 * as the plate assembles (`.frame-rule-x`/`-y`, globals.css). */
function Rule({ className }: { className: string }) {
  const axis = /border-[lr]\b/.test(className) ? "frame-rule-y" : "frame-rule-x";
  return <span className={`${axis} absolute border-primary ${className}`} />;
}

/** Where the plate's few stars sit, and how far out of step they twinkle. */
const TWINKLES = [
  { pos: "top-[16%] left-[7%]", size: 9, delay: "0s" },
  { pos: "top-[30%] right-[6%]", size: 7, delay: "1.7s" },
  { pos: "bottom-[22%] left-[5%]", size: 6, delay: "3.1s" },
  { pos: "bottom-[12%] right-[9%]", size: 9, delay: "0.9s" },
] as const;

/**
 * A chapter's plate, built as a machine (TASK-illuminated-homepage-chapters.md,
 * second pass). Two mechanisms drive it: the crest, a toothed rack whose moon
 * carriage steps to this chapter's phase, and the foot, a gear between two
 * pinions. As the chapter assembles, the rules run out from those two
 * mechanisms, the corner scrolls turn on their bosses and lock, and the foot
 * train turns one tooth per step; at rest it keeps ticking on the escapement.
 *
 * Every moving part reads `--a` (the chapter's assembly step, 0–4) with a
 * fallback of 4, so without the chapter's CSS (no JS, flow, reduced motion)
 * the plate is simply drawn.
 */
export function PlateFrame({ station, className = "" }: { station: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {/* sides drop from the top corners; the bottom runs out from the foot
          train; the top runs out from the crest. Outer rule, then inner. */}
      <Rule className="top-0 bottom-0 left-0 origin-top border-l opacity-40" />
      <Rule className="top-0 right-0 bottom-0 origin-top border-r opacity-40" />
      <Rule className="top-2 bottom-2 left-2 origin-top border-l opacity-20" />
      <Rule className="top-2 right-2 bottom-2 origin-top border-r opacity-20" />
      <Rule className="right-[calc(50%+2.15rem)] bottom-0 left-0 origin-right border-b opacity-40" />
      <Rule className="right-0 bottom-0 left-[calc(50%+2.15rem)] origin-left border-b opacity-40" />
      <Rule className="right-[calc(50%+2.15rem)] bottom-2 left-2 origin-right border-b opacity-20" />
      <Rule className="right-2 bottom-2 left-[calc(50%+2.15rem)] origin-left border-b opacity-20" />
      {/* the top breaks for the crest instead of running under it */}
      <Rule className="top-0 right-[calc(50%+8.25rem)] left-0 origin-right border-t opacity-40 sm:right-[calc(50%+10.75rem)]" />
      <Rule className="top-0 right-0 left-[calc(50%+8.25rem)] origin-left border-t opacity-40 sm:left-[calc(50%+10.75rem)]" />
      <Rule className="top-2 right-[calc(50%+8.25rem)] left-2 origin-right border-t opacity-20 sm:right-[calc(50%+10.75rem)]" />
      <Rule className="top-2 right-2 left-[calc(50%+8.25rem)] origin-left border-t opacity-20 sm:left-[calc(50%+10.75rem)]" />
      <CornerScroll className="top-0 left-0" />
      <CornerScroll className="top-0 right-0" mirror="scaleX(-1)" />
      <CornerScroll className="bottom-0 left-0" mirror="scaleY(-1)" />
      <CornerScroll className="right-0 bottom-0" mirror="scale(-1)" />
      {TWINKLES.map((s) => (
        <span key={s.pos} className={`frame-twinkle absolute text-primary ${s.pos}`} style={{ animationDelay: s.delay }}>
          <Sparkle size={s.size} />
        </span>
      ))}
      {/* crest: the rack, across the top rule */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <PhaseRule current={station} className="w-60 sm:w-80" />
      </div>
      {/* foot: the drive train, across the bottom rule */}
      <svg viewBox="-34 -12 68 24" className="absolute bottom-0 left-1/2 h-11 w-[7.8rem] -translate-x-1/2 translate-y-1/2 overflow-visible text-primary" fill="none" stroke="currentColor">
        {([-13.5, 13.5] as const).map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <g className="train-pinion">
              <g className="train-idle-pinion">
                <path d={FOOT_PINION} className="fill-background" strokeWidth="0.6" strokeLinejoin="round" transform={`rotate(${x > 0 ? 25.7 : 0})`} />
                <circle r="1.3" fill="currentColor" stroke="none" />
                {/* keeps the group's box centred on the axle, so it turns true */}
                <circle r="6.5" stroke="none" />
              </g>
            </g>
          </g>
        ))}
        <g className="train-gear">
          <g className="train-idle-gear">
            <path d={FOOT_GEAR} className="fill-background" strokeWidth="0.7" strokeLinejoin="round" transform="rotate(15)" />
            <circle r="5.2" strokeWidth="0.5" />
            <path d="M0-5.2V5.2M-5.2 0H5.2" strokeWidth="0.5" />
            <circle r="1.9" fill="currentColor" stroke="none" />
            <circle r="10" stroke="none" />
          </g>
        </g>
      </svg>
    </div>
  );
}
