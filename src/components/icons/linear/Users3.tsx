import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * UserAdd (`Users3`)
 *
 * - Category: `Users`
 * - Animation preset: `user-minus`
 */
export function Users3({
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
      <path d="M 16 11 H 22 M 13 6 C 13 8.209 11.209 10 9 10 C 6.791 10 5 8.209 5 6 C 5 3.791 6.791 2 9 2 C 11.209 2 13 3.791 13 6 Z M 6 21 H 12 C 14.209 21 16 19.209 16 17 C 16 14.791 14.209 13 12 13 H 6 C 3.791 13 2 14.791 2 17 C 2 19.209 3.791 21 6 21 Z" />
    </svg>
  );
}
