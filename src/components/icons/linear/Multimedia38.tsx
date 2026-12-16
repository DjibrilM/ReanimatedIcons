import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia38`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export function Multimedia38({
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
      <path d="M 2 13 C 2 18.523 6.477 23 12 23 C 17.523 23 22 18.523 22 13 C 22 7.477 17.523 3 12 3 C 9.748 3 7.671 3.744 5.999 5 C 5.242 5.569 4.569 6.242 4 6.999 L 3.873 7.134 M 8.92 7.657 L 6.934 7.666 H 6.934 C 5.35 7.673 4.558 7.676 4.017 7.257 C 3.967 7.219 3.919 7.178 3.873 7.134 C 3.797 7.063 3.726 6.985 3.662 6.903 C 3.243 6.361 3.247 5.569 3.254 3.986 L 3.263 2 M 14.76 10 H 11 C 9.895 10 9 10.895 9 12 V 13 C 9 13.552 9.448 14 10 14 H 14 C 14.552 14 15 14.448 15 15 V 16 C 15 17.105 14.105 18 13 18 H 9" />
    </svg>
  );
}
