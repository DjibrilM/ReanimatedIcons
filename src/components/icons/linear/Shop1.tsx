import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Cart (`Shop1`)
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 * - Aliases: ShoppingCart
 */
export function Shop1({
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
      <path d="M 16 11 V 7.083 M 8 11 V 7.083 M 8 7.083 V 6 C 8 3.791 9.791 2 12 2 C 14.209 2 16 3.791 16 6 V 7.083 M 8 7.083 C 8.787 7 9.789 7 11.188 7 H 12.812 C 14.211 7 15.213 7 16 7.083 M 8 7.083 C 7.398 7.146 6.922 7.258 6.492 7.455 C 5.618 7.856 4.878 8.5 4.36 9.311 C 3.773 10.231 3.603 11.454 3.264 13.899 C 2.828 17.04 2.61 18.61 3.089 19.83 C 3.51 20.9 4.287 21.793 5.29 22.357 C 6.432 23 8.017 23 11.188 23 H 12.812 C 15.983 23 17.568 23 18.71 22.357 C 19.712 21.793 20.49 20.9 20.911 19.83 C 21.39 18.61 21.172 17.04 20.736 13.899 C 20.396 11.454 20.227 10.231 19.639 9.311 C 19.122 8.5 18.382 7.856 17.508 7.455 C 17.078 7.258 16.602 7.146 16 7.083" />
    </svg>
  );
}
