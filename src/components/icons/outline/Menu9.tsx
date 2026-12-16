import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Menu9`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export function Menu9({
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
      <path d="M 4 9.25 C 2.481 9.25 1.25 10.481 1.25 12 C 1.25 13.519 2.481 14.75 4 14.75 C 5.519 14.75 6.75 13.519 6.75 12 C 6.75 10.481 5.519 9.25 4 9.25 Z M 2.75 12 C 2.75 11.31 3.31 10.75 4 10.75 C 4.69 10.75 5.25 11.31 5.25 12 C 5.25 12.69 4.69 13.25 4 13.25 C 3.31 13.25 2.75 12.69 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 20 9.25 C 18.481 9.25 17.25 10.481 17.25 12 C 17.25 13.519 18.481 14.75 20 14.75 C 21.519 14.75 22.75 13.519 22.75 12 C 22.75 10.481 21.519 9.25 20 9.25 Z M 18.75 12 C 18.75 11.31 19.31 10.75 20 10.75 C 20.69 10.75 21.25 11.31 21.25 12 C 21.25 12.69 20.69 13.25 20 13.25 C 19.31 13.25 18.75 12.69 18.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
