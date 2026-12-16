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
      <path d="M 15 17.25 C 14.586 17.25 14.25 17.586 14.25 18 C 14.25 18.414 14.586 18.75 15 18.75 H 21 C 21.414 18.75 21.75 18.414 21.75 18 C 21.75 17.586 21.414 17.25 21 17.25 H 15 Z" />
      <path d="M 6 6.75 C 6 4.127 8.127 2 10.75 2 C 13.373 2 15.5 4.127 15.5 6.75 C 15.5 9.373 13.373 11.5 10.75 11.5 C 8.127 11.5 6 9.373 6 6.75 Z" />
      <path d="M 3 17.75 C 3 15.127 5.127 13 7.75 13 H 13.75 C 15.755 13 17.47 14.243 18.167 16 H 15 C 13.895 16 13 16.895 13 18 C 13 19.105 13.895 20 15 20 H 17.934 C 17.132 21.488 15.559 22.5 13.75 22.5 H 7.75 C 5.127 22.5 3 20.373 3 17.75 Z" />
    </svg>
  );
}
