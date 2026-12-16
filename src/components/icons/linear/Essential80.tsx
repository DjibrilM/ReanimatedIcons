import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential80`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential80({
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
      <path d="M 20 7 L 14.609 13.469 C 12.473 16.032 11.405 17.314 10 17.314 C 8.595 17.314 7.527 16.032 5.391 13.469 L 4 11.8" />
    </svg>
  );
}
