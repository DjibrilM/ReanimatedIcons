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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 4 11.25 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 4 Z" />
    </svg>
  );
}
