import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Shop (`Shop3`)
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 * - Aliases: Store
 */
export function Shop3({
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
      <path d="M 8 11 L 8.4 11.4 C 10.388 13.388 13.612 13.388 15.6 11.4 L 16 11 M 16 6.083 V 6 C 16 3.791 14.209 2 12 2 C 9.791 2 8 3.791 8 6 V 6.083 M 8 6.083 C 7.398 6.146 6.922 6.258 6.492 6.455 C 5.618 6.856 4.878 7.5 4.36 8.311 C 3.773 9.231 3.604 10.454 3.264 12.899 C 2.828 16.04 2.61 17.61 3.089 18.83 C 3.51 19.9 4.287 20.793 5.29 21.357 C 6.432 22 8.017 22 11.188 22 H 12.812 C 15.983 22 17.568 22 18.71 21.357 C 19.712 20.793 20.49 19.9 20.911 18.83 C 21.39 17.61 21.172 16.04 20.736 12.899 C 20.396 10.454 20.226 9.231 19.639 8.311 C 19.122 7.5 18.382 6.856 17.508 6.455 C 17.078 6.258 16.602 6.146 16 6.083 C 15.213 6 14.211 6 12.812 6 H 11.188 C 9.789 6 8.787 6 8 6.083 Z" />
    </svg>
  );
}
