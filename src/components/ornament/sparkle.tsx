/** The refs' four-point star. Static SVG, themed by `currentColor`. */
export function Sparkle({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="-10 -10 20 20" width={size} height={size} aria-hidden="true" className={className}>
      <path d="M0-10C.8-2.4 2.4-.8 10 0 2.4.8.8 2.4 0 10-.8 2.4-2.4.8-10 0-2.4-.8-.8-2.4 0-10Z" fill="currentColor" />
    </svg>
  );
}
