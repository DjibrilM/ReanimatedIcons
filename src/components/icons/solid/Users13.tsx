import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users13`
 *
 * - Category: `Users`
 * - Animation preset: `water-fill`
 */
export function Users13({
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
      <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 15.048 21.48 17.802 19.442 19.757 C 17.512 21.61 14.888 22.75 12 22.75 C 9.112 22.75 6.488 21.61 4.558 19.757 C 2.52 17.802 1.25 15.048 1.25 12 Z M 18.083 18.969 C 17.652 17.679 16.434 16.75 15 16.75 H 9 C 7.566 16.75 6.348 17.679 5.917 18.969 C 7.544 20.39 9.671 21.25 12 21.25 C 14.329 21.25 16.456 20.39 18.083 18.969 Z M 12 4.25 C 9.377 4.25 7.25 6.377 7.25 9 C 7.25 11.623 9.377 13.75 12 13.75 C 14.623 13.75 16.75 11.623 16.75 9 C 16.75 6.377 14.623 4.25 12 4.25 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
