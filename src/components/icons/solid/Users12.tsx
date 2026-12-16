import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users12`
 *
 * - Category: `Users`
 * - Animation preset: `water-fill`
 */
export function Users12({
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
      <path d="M 18.923 19.216 C 20.82 17.396 22 14.836 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 14.836 3.18 17.396 5.077 19.216 M 18.923 19.216 C 17.126 20.94 14.687 22 12 22 C 9.313 22 6.874 20.94 5.077 19.216 M 18.923 19.216 C 18.559 17.382 16.941 16 15 16 H 9 C 7.059 16 5.441 17.382 5.077 19.216 M 16 9 C 16 11.209 14.209 13 12 13 C 9.791 13 8 11.209 8 9 C 8 6.791 9.791 5 12 5 C 14.209 5 16 6.791 16 9 Z" />
      <path d="M 15 16 H 9 C 7.059 16 5.441 17.382 5.077 19.216 C 6.874 20.94 9.313 22 12 22 C 14.687 22 17.126 20.94 18.923 19.216 C 18.559 17.382 16.941 16 15 16 Z" />
      <path d="M 16 9 C 16 11.209 14.209 13 12 13 C 9.791 13 8 11.209 8 9 C 8 6.791 9.791 5 12 5 C 14.209 5 16 6.791 16 9 Z" />
    </svg>
  );
}
