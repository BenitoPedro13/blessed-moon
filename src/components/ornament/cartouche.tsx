"use client";

import type { ReactNode } from "react";

import Link from "@/components/localized-link";
import { useSound } from "@/components/sound-provider";

import { Sparkle } from "./sparkle";

/**
 * A Nouveau whiplash flourish, drawn for the LEFT end of a cartouche: it
 * leaves the plate's point at (40,16), curls back on itself, and trails a
 * second tendril below ending in a dot. The right end is the same drawing
 * mirrored in CSS, so both ends are always symmetrical.
 */
function Flourish({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 40 32"
      aria-hidden="true"
      className="cartouche-flourish"
      data-side={side}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path d="M40 16C31 16 27 9 19 9C12 9 8.5 13.5 10.5 18C12.4 22 18 21 18 17.4C18 15 15 14.4 13.8 16" strokeWidth="1.1" />
      <path d="M29 16C25 21 18 26 8 25.5" strokeWidth="0.8" />
      <circle cx="6" cy="25.4" r="1.5" fill="currentColor" stroke="none" />
      <path d="M3 9.5C3.3 11.4 3.6 11.7 5.5 12 3.6 12.3 3.3 12.6 3 14.5 2.7 12.6 2.4 12.3.5 12 2.4 11.7 2.7 11.4 3 9.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

type Variant = "gold" | "line";
type Size = "sm" | "md" | "lg";

/**
 * The site's call to action, as an object rather than a box: an elongated
 * Deco plaque in gold foil with an engraved inner rule, Nouveau whiplash
 * flourishes leaving both points, and a band of light that crosses the metal
 * on hover. `line` is the same plaque drawn in gold hairline on night, for
 * the secondary action. Geometry and motion live in globals.css (`.cartouche`).
 *
 * Renders a localized link when given `href`, otherwise a button.
 */
export function Cartouche({
  href,
  children,
  variant = "gold",
  size = "md",
  flourish = true,
  className = "",
  onClick,
  type = "button",
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  flourish?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const { playHover, playClick } = useSound();
  const body = (
    <>
      {flourish && <Flourish side="left" />}
      <span className="cartouche-plate">
        <span className="cartouche-inner" aria-hidden="true" />
        <span className="cartouche-sheen" aria-hidden="true" />
        <span className="cartouche-label">
          <Sparkle size={7} className="cartouche-star" />
          {children}
          <Sparkle size={7} className="cartouche-star" />
        </span>
      </span>
      {flourish && <Flourish side="right" />}
    </>
  );
  const props = {
    className: `cartouche ${className}`,
    "data-variant": variant,
    "data-size": size,
    "data-flourish": flourish ? "" : undefined,
    onMouseEnter: playHover,
    onClick: () => {
      playClick();
      onClick?.();
    },
  };
  return href ? (
    <Link href={href} {...props}>
      {body}
    </Link>
  ) : (
    <button type={type} {...props}>
      {body}
    </button>
  );
}
