import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent27`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent27({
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
      <path d="M 15 20.971 C 16.864 20.907 18.034 20.702 18.939 20.045 C 19.363 19.737 19.737 19.363 20.045 18.939 C 20.702 18.034 20.907 16.864 20.971 15 C 21 14.156 21 13.169 21 12 C 21 8.25 21 6.375 20.045 5.061 C 19.737 4.637 19.363 4.263 18.939 3.955 C 17.625 3 15.75 3 12 3 C 8.25 3 6.375 3 5.061 3.955 C 4.637 4.263 4.263 4.637 3.955 5.061 C 3 6.375 3 8.25 3 12 C 3 15.75 3 17.625 3.955 18.939 C 4.263 19.363 4.637 19.737 5.061 20.045 C 6.375 21 8.25 21 12 21 C 13.169 21 14.156 21 15 20.971 Z M 20.971 15 C 20.061 15 19.602 15.001 19.218 15.062 C 17.078 15.4 15.4 17.078 15.062 19.218 C 15.001 19.602 15 20.061 15 20.971 M 13 12 L 16 12 M 8 8 L 16 8" />
    </svg>
  );
}
