import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent63`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent63({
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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 21 13 C 21 16.75 21 18.625 20.045 19.939 C 19.737 20.363 19.363 20.737 18.939 21.045 C 17.625 22 15.75 22 12 22 C 8.25 22 6.375 22 5.061 21.045 C 4.637 20.737 4.263 20.363 3.955 19.939 C 3 18.625 3 16.75 3 13 V 11 C 3 10.161 3 9.416 3.011 8.75 L 3.081 8.75 C 3.933 8.75 4.452 8.75 4.899 8.679 C 7.36 8.29 9.29 6.36 9.679 3.899 C 9.75 3.452 9.75 2.933 9.75 2.081 L 9.75 2.011 C 10.416 2 11.161 2 12 2 C 15.75 2 17.625 2 18.939 2.955 C 19.363 3.263 19.737 3.637 20.045 4.061 C 21 5.375 21 7.25 21 11 V 13 Z M 9 12.25 C 8.586 12.25 8.25 12.586 8.25 13 C 8.25 13.414 8.586 13.75 9 13.75 H 15 C 15.414 13.75 15.75 13.414 15.75 13 C 15.75 12.586 15.414 12.25 15 12.25 H 9 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 4.665 7.198 C 4.356 7.247 3.976 7.25 3.065 7.25 C 3.16 5.81 3.391 4.838 3.955 4.061 C 4.263 3.637 4.637 3.263 5.061 2.955 C 5.838 2.391 6.81 2.16 8.25 2.065 C 8.25 2.976 8.247 3.356 8.198 3.665 C 7.91 5.483 6.483 6.91 4.665 7.198 Z" />
    </svg>
  );
}
