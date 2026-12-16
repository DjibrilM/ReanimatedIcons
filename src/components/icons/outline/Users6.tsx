import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users6`
 *
 * - Category: `Users`
 * - Animation preset: `user-minus`
 */
export function Users6({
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
      <path d="M 11 2.25 C 8.377 2.25 6.25 4.377 6.25 7 C 6.25 9.623 8.377 11.75 11 11.75 C 13.623 11.75 15.75 9.623 15.75 7 C 15.75 4.377 13.623 2.25 11 2.25 Z M 7.75 7 C 7.75 5.205 9.205 3.75 11 3.75 C 12.795 3.75 14.25 5.205 14.25 7 C 14.25 8.795 12.795 10.25 11 10.25 C 9.205 10.25 7.75 8.795 7.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 8 13.25 C 5.377 13.25 3.25 15.377 3.25 18 C 3.25 20.623 5.377 22.75 8 22.75 H 14 C 14.414 22.75 14.75 22.414 14.75 22 C 14.75 21.586 14.414 21.25 14 21.25 H 8 C 6.205 21.25 4.75 19.795 4.75 18 C 4.75 16.205 6.205 14.75 8 14.75 H 14 C 14.414 14.75 14.75 14.414 14.75 14 C 14.75 13.586 14.414 13.25 14 13.25 H 8 Z" />
      <path d="M 15 17.25 C 14.586 17.25 14.25 17.586 14.25 18 C 14.25 18.414 14.586 18.75 15 18.75 H 21 C 21.414 18.75 21.75 18.414 21.75 18 C 21.75 17.586 21.414 17.25 21 17.25 H 15 Z" />
    </svg>
  );
}
