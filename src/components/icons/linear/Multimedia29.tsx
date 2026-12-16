import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia29`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export function Multimedia29({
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
      <path d="M 5.985 4 C 6.961 4 7.903 3.642 8.632 2.994 L 8.848 2.802 C 10.646 1.204 13.354 1.204 15.152 2.802 L 15.368 2.994 C 16.097 3.642 17.039 4 18.015 4 C 20.216 4 22 5.784 22 7.985 V 13 C 22 16.75 22 18.625 21.045 19.939 C 20.737 20.364 20.363 20.737 19.939 21.045 C 18.625 22 16.75 22 13 22 H 11 C 7.25 22 5.375 22 4.061 21.045 C 3.637 20.737 3.263 20.364 2.955 19.939 C 2 18.625 2 16.75 2 13 V 7.985 C 2 5.784 3.784 4 5.985 4 Z M 8 13 C 8 15.209 9.791 17 12 17 C 14.209 17 16 15.209 16 13 C 16 10.791 14.209 9 12 9 C 9.791 9 8 10.791 8 13 Z" />
      <path d="M 17 8 C 17 8.552 17.448 9 18 9 C 18.552 9 19 8.552 19 8 C 19 7.448 18.552 7 18 7 C 17.448 7 17 7.448 17 8 Z" />
    </svg>
  );
}
