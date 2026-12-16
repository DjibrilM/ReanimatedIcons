import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users5`
 *
 * - Category: `Users`
 * - Animation preset: `user-plus-spin`
 */
export function Users5({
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
      <path d="M 14 14 H 8 C 5.791 14 4 15.791 4 18 C 4 20.209 5.791 22 8 22 H 14 M 15 18 H 21 M 18 21 V 15 M 15 7 C 15 9.209 13.209 11 11 11 C 8.791 11 7 9.209 7 7 C 7 4.791 8.791 3 11 3 C 13.209 3 15 4.791 15 7 Z" />
    </svg>
  );
}
