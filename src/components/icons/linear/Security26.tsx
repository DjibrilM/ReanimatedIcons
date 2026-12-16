import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security26`
 *
 * - Category: `Security`
 * - Animation preset: `shutter-snap`
 */
export function Security26({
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
      <path d="M 3 15 L 3 16 C 3 18.761 5.239 21 8 21 H 9 M 9 3 H 8 C 5.239 3 3 5.239 3 8 V 9 M 21 9 V 8 C 21 5.239 18.761 3 16 3 L 15 3 M 15 21 H 16 C 18.761 21 21 18.761 21 16 V 15 M 12 14 C 10.895 14 10 13.105 10 12 C 10 10.895 10.895 10 12 10 C 13.105 10 14 10.895 14 12 C 14 13.105 13.105 14 12 14 Z" />
    </svg>
  );
}
