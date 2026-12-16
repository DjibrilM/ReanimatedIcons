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
      <path d="M 9 2 C 6.377 2 4.25 4.127 4.25 6.75 C 4.25 9.373 6.377 11.5 9 11.5 C 11.623 11.5 13.75 9.373 13.75 6.75 C 13.75 4.127 11.623 2 9 2 Z" />
      <path d="M 19.75 8.75 C 19.75 8.336 19.414 8 19 8 C 18.586 8 18.25 8.336 18.25 8.75 V 11 H 16 C 15.586 11 15.25 11.336 15.25 11.75 C 15.25 12.164 15.586 12.5 16 12.5 H 18.25 V 14.75 C 18.25 15.164 18.586 15.5 19 15.5 C 19.414 15.5 19.75 15.164 19.75 14.75 V 12.5 H 22 C 22.414 12.5 22.75 12.164 22.75 11.75 C 22.75 11.336 22.414 11 22 11 H 19.75 V 8.75 Z" />
      <path d="M 6 13 C 3.377 13 1.25 15.127 1.25 17.75 C 1.25 20.373 3.377 22.5 6 22.5 H 12 C 14.623 22.5 16.75 20.373 16.75 17.75 C 16.75 15.127 14.623 13 12 13 H 6 Z" />
    </svg>
  );
}
