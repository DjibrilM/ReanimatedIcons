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
      <path d="M 9 1.25 C 6.377 1.25 4.25 3.377 4.25 6 C 4.25 8.623 6.377 10.75 9 10.75 C 11.623 10.75 13.75 8.623 13.75 6 C 13.75 3.377 11.623 1.25 9 1.25 Z M 5.75 6 C 5.75 4.205 7.205 2.75 9 2.75 C 10.795 2.75 12.25 4.205 12.25 6 C 12.25 7.795 10.795 9.25 9 9.25 C 7.205 9.25 5.75 7.795 5.75 6 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 16 10.25 C 15.586 10.25 15.25 10.586 15.25 11 C 15.25 11.414 15.586 11.75 16 11.75 H 22 C 22.414 11.75 22.75 11.414 22.75 11 C 22.75 10.586 22.414 10.25 22 10.25 H 16 Z" />
      <path d="M 6 12.25 C 3.377 12.25 1.25 14.377 1.25 17 C 1.25 19.623 3.377 21.75 6 21.75 H 12 C 14.623 21.75 16.75 19.623 16.75 17 C 16.75 14.377 14.623 12.25 12 12.25 H 6 Z M 2.75 17 C 2.75 15.205 4.205 13.75 6 13.75 H 12 C 13.795 13.75 15.25 15.205 15.25 17 C 15.25 18.795 13.795 20.25 12 20.25 H 6 C 4.205 20.25 2.75 18.795 2.75 17 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
