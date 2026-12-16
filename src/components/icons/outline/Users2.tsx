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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 9 2.25 C 6.377 2.25 4.25 4.377 4.25 7 C 4.25 9.623 6.377 11.75 9 11.75 C 11.623 11.75 13.75 9.623 13.75 7 C 13.75 4.377 11.623 2.25 9 2.25 Z M 5.75 7 C 5.75 5.205 7.205 3.75 9 3.75 C 10.795 3.75 12.25 5.205 12.25 7 C 12.25 8.795 10.795 10.25 9 10.25 C 7.205 10.25 5.75 8.795 5.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 19.75 9 C 19.75 8.586 19.414 8.25 19 8.25 C 18.586 8.25 18.25 8.586 18.25 9 V 11.25 H 16 C 15.586 11.25 15.25 11.586 15.25 12 C 15.25 12.414 15.586 12.75 16 12.75 H 18.25 V 15 C 18.25 15.414 18.586 15.75 19 15.75 C 19.414 15.75 19.75 15.414 19.75 15 V 12.75 H 22 C 22.414 12.75 22.75 12.414 22.75 12 C 22.75 11.586 22.414 11.25 22 11.25 H 19.75 V 9 Z" />
      <path d="M 6 13.25 C 3.377 13.25 1.25 15.377 1.25 18 C 1.25 20.623 3.377 22.75 6 22.75 H 12 C 14.623 22.75 16.75 20.623 16.75 18 C 16.75 15.377 14.623 13.25 12 13.25 H 6 Z M 2.75 18 C 2.75 16.205 4.205 14.75 6 14.75 H 12 C 13.795 14.75 15.25 16.205 15.25 18 C 15.25 19.795 13.795 21.25 12 21.25 H 6 C 4.205 21.25 2.75 19.795 2.75 18 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
