import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia41`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia41({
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
      <path d="M 7 12 L 8 11 C 8.369 10.631 9 10.892 9 11.414 V 17 M 22 13 C 22 18.523 17.523 23 12 23 C 6.477 23 2 18.523 2 13 C 2 7.477 6.477 3 12 3 C 14.252 3 16.329 3.744 18.001 5 C 18.758 5.569 19.431 6.242 20 6.999 L 20.125 7.136 M 20.737 2 L 20.746 3.986 C 20.753 5.569 20.757 6.361 20.338 6.903 C 20.273 6.986 20.202 7.064 20.125 7.136 M 15.08 7.657 L 17.066 7.666 C 18.65 7.673 19.442 7.676 19.983 7.257 C 20.032 7.219 20.08 7.179 20.125 7.136 M 15 17 C 13.895 17 13 16.105 13 15 V 13 C 13 11.895 13.895 11 15 11 C 16.105 11 17 11.895 17 13 V 15 C 17 16.105 16.105 17 15 17 Z" />
    </svg>
  );
}
