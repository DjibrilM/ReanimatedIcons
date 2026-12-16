import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential86`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential86({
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
      <path d="M 21.8 14 C 19.132 14 17.774 14.013 16.73 14.545 C 15.789 15.024 15.024 15.789 14.545 16.73 C 14.013 17.774 14 19.132 14 21.8 M 21.8 14 C 21.931 13.354 22 12.685 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 C 12.685 22 13.354 21.931 14 21.8 M 21.8 14 C 21.005 17.918 17.918 21.005 14 21.8" />
    </svg>
  );
}
