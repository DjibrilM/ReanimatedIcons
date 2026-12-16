import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent37`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent37({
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
      <path d="M 9 21.971 C 7.136 21.907 5.966 21.702 5.061 21.045 C 4.637 20.737 4.263 20.363 3.955 19.939 C 3.298 19.034 3.093 17.864 3.029 16 C 3 15.156 3 14.169 3 13 V 11 C 3 7.25 3 5.375 3.955 4.061 C 4.263 3.637 4.637 3.263 5.061 2.955 C 6.375 2 8.25 2 12 2 C 15.75 2 17.625 2 18.939 2.955 C 19.363 3.263 19.737 3.637 20.045 4.061 C 21 5.375 21 7.25 21 11 V 13 C 21 16.75 21 18.625 20.045 19.939 C 19.737 20.363 19.363 20.737 18.939 21.045 C 17.625 22 15.75 22 12 22 C 10.831 22 9.844 22 9 21.971 Z M 3.029 16 C 3.939 16 4.398 16.001 4.782 16.062 C 6.922 16.4 8.6 18.078 8.938 20.218 C 8.999 20.602 9 21.061 9 21.971 M 13 16 H 16 M 8 12 H 16 M 13 8 H 16" />
    </svg>
  );
}
