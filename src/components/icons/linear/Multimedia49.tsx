import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia49`
 *
 * - Category: `Multimedia`
 * - Animation preset: `swap-horizontal`
 */
export function Multimedia49({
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
      <path d="M 12 8 L 12 16 M 15 9 V 15 M 18 11 V 13 M 9 9 L 9 15 M 6 11 V 13" />
    </svg>
  );
}
