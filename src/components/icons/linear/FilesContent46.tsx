import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent46`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-up`
 */
export function FilesContent46({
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
      <path d="M 20.971 9 C 20.907 7.136 20.702 5.966 20.045 5.061 C 19.737 4.637 19.363 4.263 18.939 3.955 C 18.034 3.298 16.864 3.093 15 3.029 C 14.156 3 13.169 3 12 3 C 8.25 3 6.375 3 5.061 3.955 C 4.637 4.263 4.263 4.637 3.955 5.061 C 3 6.375 3 8.25 3 12 C 3 15.75 3 17.625 3.955 18.939 C 4.263 19.363 4.637 19.737 5.061 20.045 C 6.375 21 8.25 21 12 21 C 15.75 21 17.625 21 18.939 20.045 C 19.363 19.737 19.737 19.363 20.045 18.939 C 21 17.625 21 15.75 21 12 C 21 10.831 21 9.844 20.971 9 Z M 15 3.029 C 15 3.939 15.001 4.398 15.062 4.782 C 15.4 6.922 17.078 8.6 19.218 8.938 C 19.602 8.999 20.061 9 20.971 9 M 11 17 V 9.8 C 11 9.533 11 9 11 9 M 15 12.2 L 13.602 10.79 C 12.487 9.665 11.93 9.103 11.251 9.016 C 11.167 9.005 11.084 9 11 9 C 10.916 9 10.833 9.005 10.749 9.016 C 10.07 9.103 9.513 9.665 8.398 10.79 L 7 12.2" />
    </svg>
  );
}
