import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential45`
 *
 * - Category: `Essential`
 * - Animation preset: `media-bounce`
 */
export function Essential45({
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
      <path d="M 5 23 L 7 21 L 7.046 20.955 M 19 23 L 17 21 L 16.957 20.955 M 12 5 L 15 2 M 12 5 L 9 2 M 16.957 20.955 C 17.96 20.896 18.668 20.762 19.27 20.455 C 20.211 19.976 20.976 19.211 21.455 18.27 C 22 17.2 22 15.8 22 13 C 22 10.2 22 8.8 21.455 7.73 C 20.976 6.789 20.211 6.024 19.27 5.545 C 18.2 5 16.8 5 14 5 L 12 5 L 10 5 C 7.2 5 5.8 5 4.73 5.545 C 3.789 6.024 3.024 6.789 2.545 7.73 C 2 8.8 2 10.2 2 13 C 2 15.8 2 17.2 2.545 18.27 C 3.024 19.211 3.789 19.976 4.73 20.455 C 5.333 20.762 6.041 20.896 7.046 20.955 C 7.824 21 8.779 21 10 21 H 14 C 15.223 21 16.179 21 16.957 20.955 Z" />
    </svg>
  );
}
