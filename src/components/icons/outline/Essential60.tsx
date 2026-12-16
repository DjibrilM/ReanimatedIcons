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
      <path d="M 6 4.25 C 4.481 4.25 3.25 5.481 3.25 7 C 3.25 8.519 4.481 9.75 6 9.75 C 7.519 9.75 8.75 8.519 8.75 7 C 8.75 5.481 7.519 4.25 6 4.25 Z M 4.75 7 C 4.75 6.31 5.31 5.75 6 5.75 C 6.69 5.75 7.25 6.31 7.25 7 C 7.25 7.69 6.69 8.25 6 8.25 C 5.31 8.25 4.75 7.69 4.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 12 6.25 C 11.586 6.25 11.25 6.586 11.25 7 C 11.25 7.414 11.586 7.75 12 7.75 L 20 7.75 C 20.414 7.75 20.75 7.414 20.75 7 C 20.75 6.586 20.414 6.25 20 6.25 L 12 6.25 Z" />
      <path d="M 18 14.25 C 16.481 14.25 15.25 15.481 15.25 17 C 15.25 18.519 16.481 19.75 18 19.75 C 19.519 19.75 20.75 18.519 20.75 17 C 20.75 15.481 19.519 14.25 18 14.25 Z M 16.75 17 C 16.75 16.31 17.31 15.75 18 15.75 C 18.69 15.75 19.25 16.31 19.25 17 C 19.25 17.69 18.69 18.25 18 18.25 C 17.31 18.25 16.75 17.69 16.75 17 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 4 16.25 C 3.586 16.25 3.25 16.586 3.25 17 C 3.25 17.414 3.586 17.75 4 17.75 L 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 C 12.75 16.586 12.414 16.25 12 16.25 L 4 16.25 Z" />
    </svg>
  );
}
