import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent33`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent33({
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
      <path d="M 9 20.971 C 7.136 20.907 5.966 20.702 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3.298 18.034 3.093 16.864 3.029 15 C 3 14.156 3 13.169 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 C 10.831 21 9.844 21 9 20.971 Z M 3.029 15 C 3.939 15 4.398 15.001 4.782 15.062 C 6.922 15.4 8.6 17.078 8.938 19.218 C 8.999 19.602 9 20.061 9 20.971 M 13 16 H 16 M 8 12 H 16 M 13 8 H 16" />
    </svg>
  );
}
