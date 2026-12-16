import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential42`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export function Essential42({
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
      <path d="M 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 Z M 12 6.25 C 12.414 6.25 12.75 6.586 12.75 7 V 13 C 12.75 13.414 12.414 13.75 12 13.75 C 11.586 13.75 11.25 13.414 11.25 13 V 7 C 11.25 6.586 11.586 6.25 12 6.25 Z M 12 17 C 12.552 17 13 16.552 13 16 C 13 15.448 12.552 15 12 15 C 11.448 15 11 15.448 11 16 C 11 16.552 11.448 17 12 17 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
