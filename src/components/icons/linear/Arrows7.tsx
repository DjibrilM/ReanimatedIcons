import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ChevronLeft (`Arrows7`)
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export function Arrows7({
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
      <path d="M 16 12 H 8.8 H 8 M 11.2 16 L 9.79 14.602 C 8.665 13.487 8.103 12.93 8.016 12.251 C 8.005 12.167 8 12.084 8 12 M 11.2 8 L 9.79 9.398 C 8.665 10.513 8.103 11.07 8.016 11.749 C 8.005 11.833 8 11.916 8 12 M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
