import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential64`
 *
 * - Category: `Essential`
 * - Animation preset: `menu-morph`
 */
export function Essential64({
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
      <path d="M 12 5 L 20 5 M 12 19 H 20 M 12 12 L 4 12 M 4 5 C 4 6.105 4.895 7 6 7 C 7.105 7 8 6.105 8 5 C 8 3.895 7.105 3 6 3 C 4.895 3 4 3.895 4 5 Z M 4 19 C 4 20.105 4.895 21 6 21 C 7.105 21 8 20.105 8 19 C 8 17.895 7.105 17 6 17 C 4.895 17 4 17.895 4 19 Z M 20 12 C 20 10.895 19.105 10 18 10 C 16.895 10 16 10.895 16 12 C 16 13.105 16.895 14 18 14 C 19.105 14 20 13.105 20 12 Z" />
    </svg>
  );
}
