import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ChevronRight (`Arrows8`)
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows8({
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
      <path d="M 8 12 L 15.2 12 H 16 M 12.8 16 L 14.21 14.602 C 15.335 13.487 15.897 12.93 15.984 12.251 C 15.995 12.167 16 12.084 16 12 C 16 11.916 15.995 11.833 15.984 11.749 C 15.897 11.07 15.335 10.513 14.21 9.398 L 12.8 8 M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
