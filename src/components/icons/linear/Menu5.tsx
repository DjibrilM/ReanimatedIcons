import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Menu5`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export function Menu5({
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
      <path d="M 9 18 H 15 M 5 12 H 19 M 9 6 H 15" />
    </svg>
  );
}
