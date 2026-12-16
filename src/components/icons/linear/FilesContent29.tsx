import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent29`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent29({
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
      <path d="M 15 21.971 C 16.864 21.907 18.034 21.702 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 20.702 19.034 20.907 17.864 20.971 16 C 21 15.156 21 14.169 21 13 V 11 C 21 7.25 21 5.375 20.045 4.061 C 19.737 3.637 19.363 3.263 18.939 2.955 C 17.625 2 15.75 2 12 2 C 8.25 2 6.375 2 5.061 2.955 C 4.637 3.263 4.263 3.637 3.955 4.061 C 3 5.375 3 7.25 3 11 V 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 13.169 22 14.156 22 15 21.971 Z M 20.971 16 C 20.061 16 19.602 16.001 19.218 16.062 C 17.078 16.4 15.4 18.078 15.062 20.218 C 15.001 20.602 15 21.061 15 21.971 M 8 16 H 11 M 8 12 H 16 M 8 8 H 11" />
    </svg>
  );
}
