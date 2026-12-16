import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential60`
 *
 * - Category: `Essential`
 * - Animation preset: `menu-morph`
 */
export function Essential60({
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
      <path d="M 12 17 L 4 17 M 12 7 L 20 7 M 4 7 C 4 8.105 4.895 9 6 9 C 7.105 9 8 8.105 8 7 C 8 5.895 7.105 5 6 5 C 4.895 5 4 5.895 4 7 Z M 20 17 C 20 15.895 19.105 15 18 15 C 16.895 15 16 15.895 16 17 C 16 18.105 16.895 19 18 19 C 19.105 19 20 18.105 20 17 Z" />
    </svg>
  );
}
