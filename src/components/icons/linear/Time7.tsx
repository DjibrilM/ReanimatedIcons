import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Time7`
 *
 * - Category: `Time`
 * - Animation preset: `alarm-clock`
 */
export function Time7({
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
      <path d="M 12 8 L 12 10.691 C 12 11.818 12 12.381 12.268 12.845 C 12.536 13.309 13.024 13.591 14 14.155 L 14.598 14.5 M 3 3.25 L 5.5 1.25 M 21 3.25 L 18.5 1.25 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
