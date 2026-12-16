import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Unlock (`Security2`)
 *
 * - Category: `Security`
 * - Animation preset: `key-turn`
 */
export function Security2({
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
      <path d="M 17 14 L 17.053 13.894 C 17.334 13.331 17.334 12.669 17.053 12.106 C 17.02 12.041 16.954 12 16.882 12 L 11 12 H 10.923 M 14 14 L 14.053 13.894 C 14.334 13.331 14.334 12.669 14.053 12.106 L 14 12 M 10.923 12 C 10.923 11.874 10.899 11.748 10.851 11.629 L 10.451 10.629 C 10.3 10.249 9.932 10 9.523 10 H 8 C 7.448 10 7 10.448 7 11 V 13 C 7 13.552 7.448 14 8 14 H 9.523 C 9.932 14 10.3 13.751 10.451 13.371 L 10.851 12.371 C 10.899 12.252 10.923 12.126 10.923 12 Z M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
