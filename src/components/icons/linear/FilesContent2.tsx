import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * File (`FilesContent2`)
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 * - Aliases: Document
 */
export function FilesContent2({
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
      <path d="M 18.44 2.651 C 15.979 5.112 14.692 6.351 13.146 6.595 C 12.628 6.677 12.1 6.677 11.582 6.595 C 9.992 6.343 8.676 5.04 6.072 2.436 M 18.44 2.651 C 17.149 2 15.301 2 12 2 C 9.112 2 7.336 2 6.072 2.436 M 18.44 2.651 C 18.616 2.74 18.782 2.841 18.939 2.955 C 19.363 3.263 19.737 3.637 20.045 4.061 C 21 5.375 21 7.25 21 11 V 13 C 21 16.75 21 18.625 20.045 19.939 C 19.737 20.363 19.363 20.737 18.939 21.045 C 17.625 22 15.75 22 12 22 C 8.25 22 6.375 22 5.061 21.045 C 4.637 20.737 4.263 20.363 3.955 19.939 C 3 18.625 3 16.75 3 13 V 11 C 3 7.25 3 5.375 3.955 4.061 C 4.263 3.637 4.637 3.263 5.061 2.955 C 5.363 2.735 5.695 2.566 6.072 2.436 M 8 18 H 16 M 8 14 H 16 M 8 10 H 16" />
    </svg>
  );
}
