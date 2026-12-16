import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Users (`Users2`)
 *
 * - Category: `Users`
 * - Animation preset: `user-plus-spin`
 */
export function Users2({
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
      <path d="M 16 12 H 22 M 19 15 V 12 V 9 M 13 7 C 13 9.209 11.209 11 9 11 C 6.791 11 5 9.209 5 7 C 5 4.791 6.791 3 9 3 C 11.209 3 13 4.791 13 7 Z M 6 22 H 12 C 14.209 22 16 20.209 16 18 C 16 15.791 14.209 14 12 14 H 6 C 3.791 14 2 15.791 2 18 C 2 20.209 3.791 22 6 22 Z" />
    </svg>
  );
}
