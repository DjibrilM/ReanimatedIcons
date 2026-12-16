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
      <path d="M 12 2.25 C 9.377 2.25 7.25 4.377 7.25 7 C 7.25 9.623 9.377 11.75 12 11.75 C 14.623 11.75 16.75 9.623 16.75 7 C 16.75 4.377 14.623 2.25 12 2.25 Z M 8.75 7 C 8.75 5.205 10.205 3.75 12 3.75 C 13.795 3.75 15.25 5.205 15.25 7 C 15.25 8.795 13.795 10.25 12 10.25 C 10.205 10.25 8.75 8.795 8.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 9 13.25 C 6.377 13.25 4.25 15.377 4.25 18 C 4.25 20.623 6.377 22.75 9 22.75 H 15 C 17.623 22.75 19.75 20.623 19.75 18 C 19.75 15.377 17.623 13.25 15 13.25 H 9 Z M 5.75 18 C 5.75 16.205 7.205 14.75 9 14.75 H 15 C 16.795 14.75 18.25 16.205 18.25 18 C 18.25 19.795 16.795 21.25 15 21.25 H 9 C 7.205 21.25 5.75 19.795 5.75 18 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
