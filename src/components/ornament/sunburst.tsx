/** A rising half-sun with alternating ray lengths, over a double horizon. */
export function Sunburst({ rays = 25, className = "w-56" }: { rays?: number; className?: string }) {
  const d = Array.from({ length: rays }, (_, i) => {
    const a = Math.PI + (i / (rays - 1)) * Math.PI;
    const r1 = i % 2 === 0 ? 78 : 58;
    return `M${(100 + Math.cos(a) * 30).toFixed(1)} ${(90 + Math.sin(a) * 30).toFixed(1)}L${(100 + Math.cos(a) * r1).toFixed(1)} ${(90 + Math.sin(a) * r1).toFixed(1)}`;
  }).join("");
  return (
    <svg viewBox="0 0 200 96" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <path d={d} />
      <path d="M74 90A26 26 0 0 1 126 90" />
      <path d="M10 90H190M30 94H170" />
    </svg>
  );
}
