export type DecoDividerVariant = "diamond" | "fan" | "chevron";

/**
 * Art Deco rules, after the 22-piece divider set in the rebrand refs
 * (docs/refs/rebranding/README.md). Fluid width, fixed height; hairline strokes
 * in `currentColor`, because in this system gold is line, not fill.
 */
export function DecoDivider({ variant = "diamond", className = "h-7 w-full max-w-80" }: { variant?: DecoDividerVariant; className?: string }) {
  return (
    <svg viewBox="0 0 320 28" preserveAspectRatio="xMidYMid meet" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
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
