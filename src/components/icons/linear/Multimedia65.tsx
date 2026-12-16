import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia65`
 *
 * - Category: `Multimedia`
 * - Animation preset: `slash-strike`
 */
export function Multimedia65({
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
      <path d="M 11 16 C 11 16.552 11.448 17 12 17 C 12.552 17 13 16.552 13 16 C 13 15.448 12.552 15 12 15 C 11.448 15 11 15.448 11 16 Z" />
      <path d="M 12 23 C 8.25 23 6.375 23 5.061 22.045 C 4.637 21.737 4.263 21.363 3.955 20.939 C 3 19.625 3 17.75 3 14 V 10 C 3 6.25 3 4.375 3.955 3.061 C 4.263 2.637 4.637 2.263 5.061 1.955 C 6.375 1 8.25 1 12 1 C 15.75 1 17.625 1 18.939 1.955 C 19.363 2.263 19.737 2.637 20.045 3.061 C 21 4.375 21 6.25 21 10 V 14 C 21 17.75 21 19.625 20.045 20.939 C 19.737 21.363 19.363 21.737 18.939 22.045 C 17.625 23 15.75 23 12 23 Z M 9 16 C 9 17.657 10.343 19 12 19 C 13.657 19 15 17.657 15 16 C 15 14.343 13.657 13 12 13 C 10.343 13 9 14.343 9 16 Z M 10 7 C 10 8.105 10.895 9 12 9 C 13.105 9 14 8.105 14 7 C 14 5.895 13.105 5 12 5 C 10.895 5 10 5.895 10 7 Z" />
    </svg>
  );
}
