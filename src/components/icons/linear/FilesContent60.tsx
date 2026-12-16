import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent60`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent60({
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
      <path d="M 3.029 9 C 3.093 7.136 3.298 5.966 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 5.966 3.298 7.136 3.093 9 3.029 C 9.844 3 10.831 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 10.831 3 9.844 3.029 9 Z M 9 3.029 C 9 3.939 8.999 4.398 8.938 4.782 C 8.6 6.922 6.922 8.6 4.782 8.938 C 4.398 8.999 3.939 9 3.029 9 M 13 17 V 9.8 V 9 M 17 12.2 L 15.602 10.79 C 14.487 9.665 13.93 9.103 13.251 9.016 C 13.167 9.005 13.084 9 13 9 C 12.916 9 12.833 9.005 12.749 9.016 C 12.07 9.103 11.513 9.665 10.398 10.79 L 9 12.2" />
    </svg>
  );
}
