import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential60`
 *
 * - Category: `Essential`
 * - Animation preset: `menu-morph`
 */
export function Essential60({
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
      <path d="M 3.25 7 C 3.25 5.481 4.481 4.25 6 4.25 C 7.519 4.25 8.75 5.481 8.75 7 C 8.75 8.519 7.519 9.75 6 9.75 C 4.481 9.75 3.25 8.519 3.25 7 Z" />
      <path d="M 11.25 7 C 11.25 6.586 11.586 6.25 12 6.25 L 20 6.25 C 20.414 6.25 20.75 6.586 20.75 7 C 20.75 7.414 20.414 7.75 20 7.75 L 12 7.75 C 11.586 7.75 11.25 7.414 11.25 7 Z" />
      <path d="M 18 14.25 C 16.481 14.25 15.25 15.481 15.25 17 C 15.25 18.519 16.481 19.75 18 19.75 C 19.519 19.75 20.75 18.519 20.75 17 C 20.75 15.481 19.519 14.25 18 14.25 Z" />
      <path d="M 3.25 17 C 3.25 16.586 3.586 16.25 4 16.25 L 12 16.25 C 12.414 16.25 12.75 16.586 12.75 17 C 12.75 17.414 12.414 17.75 12 17.75 L 4 17.75 C 3.586 17.75 3.25 17.414 3.25 17 Z" />
    </svg>
  );
}
