import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security30`
 *
 * - Category: `Security`
 * - Animation preset: `face-scan-frown`
 */
export function Security30({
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
      <path d="M 3 15 V 16 C 3 18.761 5.239 21 8 21 H 9 M 9 3 H 8 C 5.239 3 3 5.239 3 8 V 9 M 21 9 V 8 C 21 5.239 18.761 3 16 3 H 15 M 15 21 H 16 C 18.761 21 21 18.761 21 16 V 15 M 18 13 C 18 13 14.39 12 12 12 C 9.61 12 6 13 6 13" />
    </svg>
  );
}
