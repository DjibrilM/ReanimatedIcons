import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Menu10`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export function Menu10({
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
      <path d="M 12 1.25 C 10.481 1.25 9.25 2.481 9.25 4 C 9.25 5.519 10.481 6.75 12 6.75 C 13.519 6.75 14.75 5.519 14.75 4 C 14.75 2.481 13.519 1.25 12 1.25 Z M 10.75 4 C 10.75 3.31 11.31 2.75 12 2.75 C 12.69 2.75 13.25 3.31 13.25 4 C 13.25 4.69 12.69 5.25 12 5.25 C 11.31 5.25 10.75 4.69 10.75 4 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 12 17.25 C 10.481 17.25 9.25 18.481 9.25 20 C 9.25 21.519 10.481 22.75 12 22.75 C 13.519 22.75 14.75 21.519 14.75 20 C 14.75 18.481 13.519 17.25 12 17.25 Z M 10.75 20 C 10.75 19.31 11.31 18.75 12 18.75 C 12.69 18.75 13.25 19.31 13.25 20 C 13.25 20.69 12.69 21.25 12 21.25 C 11.31 21.25 10.75 20.69 10.75 20 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
