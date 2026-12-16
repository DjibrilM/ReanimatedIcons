import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Location4`
 *
 * - Category: `Location`
 * - Animation preset: `pin-minus`
 */
export function Location4({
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
      <path d="M 14.781 19.7 C 17.091 16.755 20 12.476 20 9.609 C 20 4.854 16.418 1 12 1 C 7.582 1 4 4.854 4 9.609 C 4 12.476 6.909 16.755 9.219 19.7 C 10.424 21.237 11.027 22.005 12 22.005 C 12.973 22.005 13.576 21.237 14.781 19.7 Z M 9 9.25 C 8.586 9.25 8.25 9.586 8.25 10 C 8.25 10.414 8.586 10.75 9 10.75 H 15 C 15.414 10.75 15.75 10.414 15.75 10 C 15.75 9.586 15.414 9.25 15 9.25 H 9 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
