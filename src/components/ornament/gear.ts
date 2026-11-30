/**
 * An engraved spur gear as one SVG path, centred on the origin: `teeth`
 * trapezoid teeth between the `root` and `tip` radii. Tooth pitch is
 * 360°/teeth, which is what lets an idle tick loop seamlessly (a gear one
 * tooth on looks the same). Pure: imported by server and client components.
 */
export function gearPath(teeth: number, root: number, tip: number) {
  const pitch = (Math.PI * 2) / teeth;
  const pt = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch;
    d += `${i ? "L" : "M"}${pt(root, a)}L${pt(tip, a + pitch * 0.18)}L${pt(tip, a + pitch * 0.42)}L${pt(root, a + pitch * 0.6)}`;
  }
  return d + "Z";
}
