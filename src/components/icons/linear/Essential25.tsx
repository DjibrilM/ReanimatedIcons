import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential25`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential25({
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
      <path d="M 16 22 L 14.425 21.606 C 13.629 21.407 12.815 21.308 12 21.308 C 11.185 21.308 10.371 21.407 9.575 21.606 L 8 22 M 12 18 V 21 V 21.308 M 12 15 L 18 15 M 9 18 H 15 C 17.8 18 19.2 18 20.27 17.455 C 21.211 16.976 21.976 16.211 22.455 15.27 C 23 14.2 23 12.8 23 10 C 23 7.2 23 5.8 22.455 4.73 C 21.976 3.789 21.211 3.024 20.27 2.545 C 19.2 2 17.8 2 15 2 H 9 C 6.2 2 4.8 2 3.73 2.545 C 2.789 3.024 2.024 3.789 1.545 4.73 C 1 5.8 1 7.2 1 10 C 1 12.8 1 14.2 1.545 15.27 C 2.024 16.211 2.789 16.976 3.73 17.455 C 4.8 18 6.2 18 9 18 Z" />
      <path d="M 8 15 C 8 15.552 7.552 16 7 16 C 6.448 16 6 15.552 6 15 C 6 14.448 6.448 14 7 14 C 7.552 14 8 14.448 8 15 Z" />
    </svg>
  );
}
