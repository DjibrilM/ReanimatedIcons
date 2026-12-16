import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent66`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-down`
 */
export function FilesContent66({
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
      <path d="M 3.029 8 C 3.093 6.136 3.298 4.966 3.955 4.061 C 4.263 3.637 4.637 3.263 5.061 2.955 C 5.966 2.298 7.136 2.093 9 2.029 C 9.844 2 10.831 2 12 2 C 15.75 2 17.625 2 18.939 2.955 C 19.363 3.263 19.737 3.637 20.045 4.061 C 21 5.375 21 7.25 21 11 V 13 C 21 16.75 21 18.625 20.045 19.939 C 19.737 20.363 19.363 20.737 18.939 21.045 C 17.625 22 15.75 22 12 22 C 8.25 22 6.375 22 5.061 21.045 C 4.637 20.737 4.263 20.363 3.955 19.939 C 3 18.625 3 16.75 3 13 V 11 C 3 9.831 3 8.844 3.029 8 Z M 9 2.029 C 9 2.939 8.999 3.398 8.938 3.782 C 8.6 5.922 6.922 7.6 4.782 7.938 C 4.398 7.999 3.939 8 3.029 8 M 12 9 V 16.2 V 17 M 8 13.8 L 9.398 15.21 C 10.513 16.335 11.07 16.897 11.749 16.984 C 11.833 16.995 11.916 17 12 17 C 12.084 17 12.167 16.995 12.251 16.984 C 12.93 16.897 13.487 16.335 14.602 15.21 L 16 13.8" />
    </svg>
  );
}
