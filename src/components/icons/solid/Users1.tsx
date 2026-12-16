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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 12 2 C 9.377 2 7.25 4.127 7.25 6.75 C 7.25 9.373 9.377 11.5 12 11.5 C 14.623 11.5 16.75 9.373 16.75 6.75 C 16.75 4.127 14.623 2 12 2 Z" />
      <path d="M 9 13 C 6.377 13 4.25 15.127 4.25 17.75 C 4.25 20.373 6.377 22.5 9 22.5 H 15 C 17.623 22.5 19.75 20.373 19.75 17.75 C 19.75 15.127 17.623 13 15 13 H 9 Z" />
    </svg>
  );
}
