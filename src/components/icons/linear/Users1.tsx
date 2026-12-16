import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * User (`Users1`)
 *
 * - Category: `Users`
 * - Animation preset: `water-fill`
 * - Aliases: Profile
 */
export function Users1({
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
      <path d="M 16 7 C 16 9.209 14.209 11 12 11 C 9.791 11 8 9.209 8 7 C 8 4.791 9.791 3 12 3 C 14.209 3 16 4.791 16 7 Z M 9 22 H 15 C 17.209 22 19 20.209 19 18 C 19 15.791 17.209 14 15 14 H 9 C 6.791 14 5 15.791 5 18 C 5 20.209 6.791 22 9 22 Z" />
    </svg>
  );
}
