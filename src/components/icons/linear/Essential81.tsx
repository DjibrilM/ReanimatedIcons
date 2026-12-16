import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential81`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential81({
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
      <path d="M 4 12 H 20" />
    </svg>
  );
}
