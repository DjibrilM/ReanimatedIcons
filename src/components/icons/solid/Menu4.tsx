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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 5 8.25 C 4.586 8.25 4.25 8.586 4.25 9 C 4.25 9.414 4.586 9.75 5 9.75 H 19 C 19.414 9.75 19.75 9.414 19.75 9 C 19.75 8.586 19.414 8.25 19 8.25 H 5 Z" />
      <path d="M 5 14.25 C 4.586 14.25 4.25 14.586 4.25 15 C 4.25 15.414 4.586 15.75 5 15.75 H 19 C 19.414 15.75 19.75 15.414 19.75 15 C 19.75 14.586 19.414 14.25 19 14.25 H 5 Z" />
    </svg>
  );
}
