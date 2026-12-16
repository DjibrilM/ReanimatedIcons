import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Bell (`Essential12`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: Notification
 */
export function Essential12({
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
      <path d="M 9.183 20 L 9.483 20.4 C 10.833 22.2 13.533 22.2 14.883 20.4 L 15.183 20 M 4.366 14.55 L 4.469 14.763 C 5.133 16.131 6.52 17 8.041 17 H 16.262 C 17.566 17 18.778 16.334 19.478 15.235 C 20.466 13.683 20.204 11.646 18.856 10.395 L 18.812 10.354 C 17.897 9.504 17.447 8.265 17.602 7.026 L 17.666 6.509 C 18.032 3.584 15.751 1 12.803 1 H 11.1 C 8.156 1 5.877 3.581 6.243 6.502 L 6.322 7.137 C 6.468 8.306 6.041 9.474 5.175 10.273 C 3.992 11.365 3.664 13.102 4.366 14.55 Z" />
    </svg>
  );
}
