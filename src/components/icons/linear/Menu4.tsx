import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Menu4`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export function Menu4({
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
      <path d="M 5 15 H 19 M 5 9 H 19" />
    </svg>
  );
}
