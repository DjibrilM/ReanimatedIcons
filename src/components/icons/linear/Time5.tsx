import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Time5`
 *
 * - Category: `Time`
 * - Animation preset: `alarm-clock`
 */
export function Time5({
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
      <path d="M 12 8.25 V 12.456 C 12 12.966 11.805 13.457 11.455 13.828 L 10 15.371 M 3 3.25 L 5.5 1.25 M 21 3.25 L 18.5 1.25 M 22 12.25 C 22 17.773 17.523 22.25 12 22.25 C 6.477 22.25 2 17.773 2 12.25 C 2 6.727 6.477 2.25 12 2.25 C 17.523 2.25 22 6.727 22 12.25 Z" />
    </svg>
  );
}
