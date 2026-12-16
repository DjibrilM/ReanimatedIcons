import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * BellDot (`Essential13`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationDot
 */
export function Essential13({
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
      <path d="M 15.183 1.615 C 14.481 1.224 13.671 1 12.803 1 H 11.1 C 8.156 1 5.877 3.581 6.243 6.502 L 6.322 7.137 C 6.468 8.306 6.041 9.474 5.175 10.273 C 3.992 11.365 3.664 13.102 4.366 14.55 L 4.47 14.763 C 5.133 16.131 6.521 17 8.041 17 H 16.262 C 17.566 17 18.779 16.334 19.478 15.235 C 20.466 13.683 20.204 11.646 18.856 10.395 L 18.813 10.354 C 18.399 9.97 18.08 9.507 17.87 9 C 17.784 8.793 17.715 8.579 17.666 8.36 M 9.183 20 L 9.483 20.4 C 10.833 22.2 13.533 22.2 14.883 20.4 L 15.183 20" />
      <path d="M 19.183 5 C 19.183 6.105 18.288 7 17.183 7 C 16.079 7 15.183 6.105 15.183 5 C 15.183 3.895 16.079 3 17.183 3 C 18.288 3 19.183 3.895 19.183 5 Z" />
    </svg>
  );
}
