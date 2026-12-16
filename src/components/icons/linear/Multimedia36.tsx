import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia36`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export function Multimedia36({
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
      <path d="M 12 8 V 16 M 15 9 V 15 M 18 11 V 13 M 9 9 L 9 15 M 6 11 V 13 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
