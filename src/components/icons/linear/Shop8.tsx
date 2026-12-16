import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Shop8`
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 */
export function Shop8({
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
      <path d="M 16 9 H 8 M 8 6.083 V 6 C 8 3.791 9.791 2 12 2 C 14.209 2 16 3.791 16 6 V 6.083 M 16 6.083 C 16.602 6.146 17.078 6.258 17.508 6.455 C 18.382 6.856 19.122 7.5 19.639 8.311 C 20.226 9.231 20.396 10.454 20.736 12.899 C 21.172 16.04 21.39 17.61 20.911 18.83 C 20.49 19.9 19.712 20.793 18.71 21.357 C 17.568 22 15.983 22 12.812 22 H 11.188 C 8.017 22 6.432 22 5.29 21.357 C 4.287 20.793 3.51 19.9 3.089 18.83 C 2.61 17.61 2.828 16.04 3.264 12.899 C 3.604 10.454 3.773 9.231 4.36 8.311 C 4.878 7.5 5.618 6.856 6.492 6.455 C 6.922 6.258 7.398 6.146 8 6.083 C 8.787 6 9.789 6 11.188 6 H 12.812 C 14.211 6 15.213 6 16 6.083 Z" />
    </svg>
  );
}
