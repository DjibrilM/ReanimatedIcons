import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential54`
 *
 * - Category: `Essential`
 * - Animation preset: `dots-wave`
 */
export function Essential54({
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
      <path d="M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
      <path d="M 9 12 C 9 12.552 8.552 13 8 13 C 7.448 13 7 12.552 7 12 C 7 11.448 7.448 11 8 11 C 8.552 11 9 11.448 9 12 Z" />
      <path d="M 13 12 C 13 12.552 12.552 13 12 13 C 11.448 13 11 12.552 11 12 C 11 11.448 11.448 11 12 11 C 12.552 11 13 11.448 13 12 Z" />
      <path d="M 17 12 C 17 12.552 16.552 13 16 13 C 15.448 13 15 12.552 15 12 C 15 11.448 15.448 11 16 11 C 16.552 11 17 11.448 17 12 Z" />
    </svg>
  );
}
