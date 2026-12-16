import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential63`
 *
 * - Category: `Essential`
 * - Animation preset: `chart-bars`
 */
export function Essential63({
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
      <path d="M 9 12 L 9 6 M 15 12 V 18 M 9 18 C 10.105 18 11 17.105 11 16 C 11 14.895 10.105 14 9 14 C 7.895 14 7 14.895 7 16 C 7 17.105 7.895 18 9 18 Z M 15 6 C 13.895 6 13 6.895 13 8 C 13 9.105 13.895 10 15 10 C 16.105 10 17 9.105 17 8 C 17 6.895 16.105 6 15 6 Z M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
