import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security23`
 *
 * - Category: `Security`
 * - Animation preset: `dots-wave`
 */
export function Security23({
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
      <path d="M 3 15 L 3 16 C 3 18.761 5.239 21 8 21 H 9 M 9 3 H 8 C 5.239 3 3 5.239 3 8 V 9 M 21 9 V 8 C 21 5.239 18.761 3 16 3 L 15 3 M 15 21 H 16 C 18.761 21 21 18.761 21 16 V 15 M 6 8 C 6 9.105 6.895 10 8 10 C 9.105 10 10 9.105 10 8 C 10 6.895 9.105 6 8 6 C 6.895 6 6 6.895 6 8 Z M 7 16 C 7 16.552 7.448 17 8 17 C 8.552 17 9 16.552 9 16 C 9 15.448 8.552 15 8 15 C 7.448 15 7 15.448 7 16 Z M 14 16 C 14 17.105 14.895 18 16 18 C 17.105 18 18 17.105 18 16 C 18 14.895 17.105 14 16 14 C 14.895 14 14 14.895 14 16 Z" />
    </svg>
  );
}
