import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users13`
 *
 * - Category: `Users`
 * - Animation preset: `water-fill`
 */
export function Users13({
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
      <path d="M 5.003 20.003 C 5.023 20.017 5.042 20.031 5.061 20.045 C 6.375 21 8.25 21 12 21 C 15.75 21 17.625 21 18.939 20.045 C 18.959 20.03 18.98 20.015 19 20 M 5.003 20.003 C 4.603 19.703 4.249 19.344 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.752 19.343 19.399 19.701 19 20 M 5.003 20.003 V 19.832 C 5.091 17.701 6.847 16 9 16 H 15 C 17.116 16 18.848 17.643 18.991 19.723 L 19 20 M 16 9 C 16 11.209 14.209 13 12 13 C 9.791 13 8 11.209 8 9 C 8 6.791 9.791 5 12 5 C 14.209 5 16 6.791 16 9 Z" />
    </svg>
  );
}
