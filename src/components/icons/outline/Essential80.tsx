import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential80`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential80({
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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 20.576 7.48 C 20.841 7.162 20.798 6.689 20.48 6.424 C 20.162 6.159 19.689 6.202 19.424 6.52 L 14.033 12.989 C 12.95 14.288 12.189 15.199 11.528 15.796 C 10.883 16.379 10.437 16.564 10 16.564 C 9.563 16.564 9.117 16.379 8.472 15.796 C 7.811 15.199 7.05 14.288 5.967 12.989 L 4.576 11.32 C 4.311 11.002 3.838 10.959 3.52 11.224 C 3.202 11.489 3.159 11.962 3.424 12.28 L 4.853 13.995 C 5.888 15.238 6.717 16.233 7.467 16.909 C 8.241 17.608 9.032 18.064 10 18.064 C 10.968 18.064 11.759 17.608 12.533 16.909 C 13.283 16.233 14.112 15.238 15.147 13.995 L 20.576 7.48 Z" />
    </svg>
  );
}
