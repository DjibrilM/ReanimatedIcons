import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * BellSilent (`Essential15`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationSilent
 */
export function Essential15({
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
      <path d="M 16.183 18 H 16.262 C 17.566 18 18.779 17.334 19.478 16.235 C 20.466 14.683 20.204 12.646 18.856 11.395 L 18.813 11.354 C 18.569 11.128 18.358 10.874 18.183 10.6 M 16.183 18 H 8.183 M 16.183 18 L 15.783 18.686 C 13.983 21.771 10.383 21.771 8.583 18.686 L 8.183 18 M 8.183 18 H 8.041 C 6.521 18 5.133 17.131 4.47 15.763 L 4.366 15.55 C 3.664 14.102 3.992 12.365 5.175 11.273 C 6.041 10.474 6.468 9.306 6.322 8.137 L 6.243 7.502 C 5.877 4.581 8.156 2 11.1 2 H 12.803 C 14.122 2 15.308 2.518 16.183 3.352" />
      <path d="M 19.183 7 C 19.183 8.105 18.288 9 17.183 9 C 16.079 9 15.183 8.105 15.183 7 C 15.183 5.895 16.079 5 17.183 5 C 18.288 5 19.183 5.895 19.183 7 Z" />
    </svg>
  );
}
