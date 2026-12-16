import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential48`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-spin-pop`
 */
export function Essential48({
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
      <path d="M 3.955 5.061 C 3 6.375 3 8.25 3 12 C 3 15.75 3 17.625 3.955 18.939 C 4.263 19.363 4.637 19.737 5.061 20.045 C 6.375 21 8.25 21 12 21 C 15.75 21 17.625 21 18.939 20.045 C 19.363 19.737 19.737 19.363 20.045 18.939 C 21 17.625 21 15.75 21 12 C 21 8.25 21 6.375 20.045 5.061 C 19.737 4.637 19.363 4.263 18.939 3.955 C 17.625 3 15.75 3 12 3 C 8.25 3 6.375 3 5.061 3.955 C 4.637 4.263 4.263 4.637 3.955 5.061 Z M 12.75 9 C 12.75 8.586 12.414 8.25 12 8.25 C 11.586 8.25 11.25 8.586 11.25 9 V 11.25 H 9 C 8.586 11.25 8.25 11.586 8.25 12 C 8.25 12.414 8.586 12.75 9 12.75 H 11.25 V 15 C 11.25 15.414 11.586 15.75 12 15.75 C 12.414 15.75 12.75 15.414 12.75 15 V 12.75 H 15 C 15.414 12.75 15.75 12.414 15.75 12 C 15.75 11.586 15.414 11.25 15 11.25 H 12.75 V 9 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
