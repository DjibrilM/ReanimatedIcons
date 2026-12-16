import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Menu6`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export function Menu6({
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
      <path d="M 5 5.25 C 4.586 5.25 4.25 5.586 4.25 6 C 4.25 6.414 4.586 6.75 5 6.75 H 19 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 5 Z" />
      <path d="M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z" />
      <path d="M 10 17.25 C 9.586 17.25 9.25 17.586 9.25 18 C 9.25 18.414 9.586 18.75 10 18.75 H 14 C 14.414 18.75 14.75 18.414 14.75 18 C 14.75 17.586 14.414 17.25 14 17.25 H 10 Z" />
    </svg>
  );
}
