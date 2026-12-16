import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * BellFavorite (`Essential14`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationFavorite
 */
export function Essential14({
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
      <path d="M 8.183 18 L 8.583 18.686 C 10.383 21.771 13.983 21.771 15.783 18.686 L 16.183 18 M 4.366 15.55 L 4.47 15.763 C 5.133 17.131 6.521 18 8.041 18 H 16.262 C 17.566 18 18.779 17.334 19.478 16.235 C 20.466 14.683 20.204 12.646 18.856 11.395 L 18.813 11.354 C 17.897 10.504 17.447 9.265 17.602 8.026 L 17.666 7.509 C 18.032 4.584 15.751 2 12.803 2 H 11.1 C 8.156 2 5.877 4.581 6.243 7.502 L 6.322 8.137 C 6.468 9.306 6.041 10.474 5.175 11.273 C 3.992 12.365 3.664 14.102 4.366 15.55 Z" />
    </svg>
  );
}
