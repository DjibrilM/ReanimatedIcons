import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users5`
 *
 * - Category: `Users`
 * - Animation preset: `user-plus-spin`
 */
export function Users5({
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
      <path d="M 18.75 15 C 18.75 14.586 18.414 14.25 18 14.25 C 17.586 14.25 17.25 14.586 17.25 15 V 17.25 H 15 C 14.586 17.25 14.25 17.586 14.25 18 C 14.25 18.414 14.586 18.75 15 18.75 H 17.25 V 21 C 17.25 21.414 17.586 21.75 18 21.75 C 18.414 21.75 18.75 21.414 18.75 21 V 18.75 H 21 C 21.414 18.75 21.75 18.414 21.75 18 C 21.75 17.586 21.414 17.25 21 17.25 H 18.75 V 15 Z" />
      <path d="M 6 6.75 C 6 4.127 8.127 2 10.75 2 C 13.373 2 15.5 4.127 15.5 6.75 C 15.5 9.373 13.373 11.5 10.75 11.5 C 8.127 11.5 6 9.373 6 6.75 Z" />
      <path d="M 3 17.75 C 3 15.127 5.127 13 7.75 13 H 13.75 C 14.73 13 15.64 13.297 16.396 13.805 C 16.147 14.138 16 14.552 16 15 V 16 H 15 C 13.895 16 13 16.895 13 18 C 13 19.105 13.895 20 15 20 H 16 V 21 C 16 21.297 16.065 21.579 16.181 21.832 C 15.47 22.256 14.638 22.5 13.75 22.5 H 7.75 C 5.127 22.5 3 20.373 3 17.75 Z" />
    </svg>
  );
}
