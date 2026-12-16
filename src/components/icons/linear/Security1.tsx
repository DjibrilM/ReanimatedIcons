import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Lock (`Security1`)
 *
 * - Category: `Security`
 * - Animation preset: `key-turn`
 */
export function Security1({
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
      <path d="M 11 12 C 11 13.105 10.105 14 9 14 C 7.895 14 7 13.105 7 12 C 7 10.895 7.895 10 9 10 C 10.105 10 11 10.895 11 12 Z M 11 12 H 16.882 C 16.954 12 17.02 12.041 17.053 12.106 C 17.334 12.669 17.334 13.331 17.053 13.894 L 17 14 M 14 14 L 14.053 13.894 C 14.334 13.331 14.334 12.669 14.053 12.106 L 14 12 M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
