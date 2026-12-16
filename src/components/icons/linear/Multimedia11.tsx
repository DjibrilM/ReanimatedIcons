import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia11`
 *
 * - Category: `Multimedia`
 * - Animation preset: `sunrise-mountain`
 */
export function Multimedia11({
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
      <path d="M 16 2 V 4 V 4.084 M 14 14 H 18 M 14 17 H 18 M 20.916 9 C 20.812 7.696 20.576 6.792 20.045 6.061 C 19.737 5.637 19.363 5.263 18.939 4.955 C 18.208 4.424 17.304 4.188 16 4.084 C 14.959 4 13.664 4 12 4 C 8.25 4 6.375 4 5.061 4.955 C 4.637 5.263 4.263 5.637 3.955 6.061 C 3.424 6.792 3.188 7.696 3.084 9 C 3 10.041 3 11.336 3 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 15.75 22 17.625 22 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 21 18.625 21 16.75 21 13 C 21 11.336 21 10.041 20.916 9 Z M 3.084 9 H 20.916 M 11 15.5 C 11 16.881 9.881 18 8.5 18 C 7.119 18 6 16.881 6 15.5 C 6 14.119 7.119 13 8.5 13 C 9.881 13 11 14.119 11 15.5 Z" />
    </svg>
  );
}
