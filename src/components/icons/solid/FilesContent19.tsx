import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent19`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent19({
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
      <path d="M 3.955 4.061 C 3 5.375 3 7.25 3 11 V 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 15.75 22 17.625 22 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 21 18.625 21 16.75 21 13 V 11 C 21 7.25 21 5.375 20.045 4.061 C 19.737 3.637 19.363 3.263 18.939 2.955 C 17.625 2 15.75 2 12 2 C 8.25 2 6.375 2 5.061 2.955 C 4.637 3.263 4.263 3.637 3.955 4.061 Z M 13 7.25 C 12.586 7.25 12.25 7.586 12.25 8 C 12.25 8.414 12.586 8.75 13 8.75 H 16 C 16.414 8.75 16.75 8.414 16.75 8 C 16.75 7.586 16.414 7.25 16 7.25 H 13 Z M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z M 13 15.25 C 12.586 15.25 12.25 15.586 12.25 16 C 12.25 16.414 12.586 16.75 13 16.75 H 16 C 16.414 16.75 16.75 16.414 16.75 16 C 16.75 15.586 16.414 15.25 16 15.25 H 13 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
