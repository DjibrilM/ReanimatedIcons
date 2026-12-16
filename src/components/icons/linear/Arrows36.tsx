import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows36`
 *
 * - Category: `Arrows`
 * - Animation preset: `spin-refresh`
 */
export function Arrows36({
  size = 24,
  color = "currentColor",
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 2 13 C 2 18.523 6.477 23 12 23 C 17.523 23 22 18.523 22 13 C 22 7.477 17.523 3 12 3 C 9.748 3 7.671 3.744 5.999 5 C 5.242 5.569 4.569 6.242 4 6.999 L 3.875 7.136 M 3.263 2 L 3.254 3.986 C 3.247 5.569 3.243 6.361 3.662 6.903 C 3.727 6.986 3.798 7.064 3.875 7.136 M 8.92 7.657 L 6.934 7.666 H 6.934 C 5.35 7.673 4.558 7.676 4.017 7.257 C 3.968 7.219 3.92 7.179 3.875 7.136" />
    </svg>
  );
}
