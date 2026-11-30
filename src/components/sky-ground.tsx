import { SkyCanvas } from "@/components/sky-canvas";

/**
 * The painted night the whole site stands on (TASK-living-sky.md) and the
 * painted moon in it (TASK-moon-bake-off.md).
 *
 * The CSS painting and a still full moon are the first paint and the whole
 * fallback (no JS, no WebGL2). SkyCanvas draws the same painting over them,
 * registered to the same `cover` box, with the paint flowing into its
 * swirls, light crossing the gold and the moon's phase lit by a moving
 * terminator; once it has drawn, `data-sky="gl"` fades it in and retires the
 * CSS layers. `.sky-moon-box` is the one place the moon's size and position
 * are defined: the CSS moon uses it, and SkyCanvas measures it.
 */
export function SkyGround() {
  return (
    <div aria-hidden="true" data-sky="css" className="sky-ground pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <div className="sky-painting absolute inset-0" />
      <div className="sky-moon-box">
        {/* eslint-disable-next-line @next/next/no-img-element -- a fixed decorative disc behind the page; next/image adds nothing here */}
        <img src="/art/sky/moon-still.webp" alt="" className="sky-moon-still size-full" decoding="async" />
      </div>
      <SkyCanvas />
      <div className="sky-grain absolute inset-0" />
    </div>
  );
}
