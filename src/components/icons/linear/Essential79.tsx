import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential79`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential79({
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
      <path d="M 5 5 L 12 12 M 12 12 L 19 19 M 12 12 L 5 19 M 12 12 L 12 12 L 19 5" />
    </svg>
  );
}
