import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia40`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia40({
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
      <path d="M 7 12 L 8 11 C 8.369 10.631 9 10.892 9 11.414 V 11.5 V 13 V 17 M 2 13 C 2 18.523 6.477 23 12 23 C 17.523 23 22 18.523 22 13 C 22 7.477 17.523 3 12 3 C 9.748 3 7.671 3.744 5.999 5 C 5.242 5.569 4.569 6.242 4 6.999 L 3.873 7.135 M 3.263 2 L 3.254 3.986 C 3.247 5.569 3.243 6.361 3.662 6.903 C 3.727 6.986 3.797 7.063 3.873 7.135 M 8.92 7.657 L 6.934 7.666 C 5.35 7.673 4.558 7.676 4.017 7.257 C 3.967 7.219 3.919 7.178 3.873 7.135 M 15 17 C 13.895 17 13 16.105 13 15 V 13 C 13 11.895 13.895 11 15 11 C 16.105 11 17 11.895 17 13 V 15 C 17 16.105 16.105 17 15 17 Z" />
    </svg>
  );
}
