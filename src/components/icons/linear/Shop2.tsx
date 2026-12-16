import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Bag (`Shop2`)
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 * - Aliases: ShoppingBag
 */
export function Shop2({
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
      <path d="M 19.897 9.791 C 20.287 10.664 20.452 11.854 20.736 13.899 C 21.172 17.04 21.39 18.61 20.911 19.83 C 20.49 20.9 19.712 21.793 18.71 22.357 C 17.568 23 15.983 23 12.812 23 H 11.188 C 8.017 23 6.432 23 5.29 22.357 C 4.287 21.793 3.51 20.9 3.089 19.83 C 2.61 18.61 2.828 17.04 3.264 13.899 C 3.53 11.984 3.692 10.818 4.032 9.961 M 7 7.267 C 7.919 7 9.121 7 11.188 7 H 12.812 C 14.879 7 16.081 7 17 7.267 C 17.178 7.319 17.346 7.381 17.508 7.455 C 18.382 7.856 19.122 8.5 19.639 9.311 C 19.736 9.462 19.821 9.62 19.897 9.791 M 19.897 9.791 L 19.808 9.879 L 18.95 10.737 C 15.616 14.07 13.95 15.737 11.879 15.737 C 9.808 15.737 8.141 14.07 4.808 10.737 L 4.032 9.961 M 17 7.267 V 7 C 17 4.239 14.761 2 12 2 C 9.238 2 7 4.239 7 7 V 7.267 M 7 7.267 C 6.821 7.319 6.654 7.381 6.492 7.455 C 5.618 7.856 4.878 8.5 4.36 9.311 C 4.233 9.51 4.126 9.724 4.032 9.961" />
    </svg>
  );
}
