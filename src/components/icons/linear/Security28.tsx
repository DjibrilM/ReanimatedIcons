import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security28`
 *
 * - Category: `Security`
 * - Animation preset: `shutter-snap`
 */
export function Security28({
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
      <path d="M 3 15 L 3 16 C 3 18.761 5.239 21 8 21 H 9 M 9 3 H 8 C 5.239 3 3 5.239 3 8 V 9 M 21 9 V 8 C 21 5.239 18.761 3 16 3 L 15 3 M 15 21 H 16 C 18.761 21 21 18.761 21 16 V 15 M 12 16 C 9.791 16 8 14.209 8 12 C 8 9.791 9.791 8 12 8 C 14.209 8 16 9.791 16 12 C 16 14.209 14.209 16 12 16 Z" />
    </svg>
  );
}
