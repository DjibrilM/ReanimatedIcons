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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 9 2 C 6.377 2 4.25 4.127 4.25 6.75 C 4.25 9.373 6.377 11.5 9 11.5 C 11.623 11.5 13.75 9.373 13.75 6.75 C 13.75 4.127 11.623 2 9 2 Z" />
      <path d="M 16 11 C 15.586 11 15.25 11.336 15.25 11.75 C 15.25 12.164 15.586 12.5 16 12.5 H 22 C 22.414 12.5 22.75 12.164 22.75 11.75 C 22.75 11.336 22.414 11 22 11 H 16 Z" />
      <path d="M 6 13 C 3.377 13 1.25 15.127 1.25 17.75 C 1.25 20.373 3.377 22.5 6 22.5 H 12 C 14.623 22.5 16.75 20.373 16.75 17.75 C 16.75 15.127 14.623 13 12 13 H 6 Z" />
    </svg>
  );
}
