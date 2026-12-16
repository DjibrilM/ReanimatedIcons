import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Location5`
 *
 * - Category: `Location`
 * - Animation preset: `pin-plus-spin`
 */
export function Location5({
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
      <path d="M 14.781 19.7 C 17.091 16.755 20 12.476 20 9.609 C 20 4.854 16.418 1 12 1 C 7.582 1 4 4.854 4 9.609 C 4 12.476 6.909 16.755 9.219 19.7 C 10.424 21.237 11.027 22.005 12 22.005 C 12.973 22.005 13.576 21.237 14.781 19.7 Z M 12.75 7 C 12.75 6.586 12.414 6.25 12 6.25 C 11.586 6.25 11.25 6.586 11.25 7 L 11.25 9.25 H 9 C 8.586 9.25 8.25 9.586 8.25 10 C 8.25 10.414 8.586 10.75 9 10.75 H 11.25 V 13 C 11.25 13.414 11.586 13.75 12 13.75 C 12.414 13.75 12.75 13.414 12.75 13 V 10.75 H 15 C 15.414 10.75 15.75 10.414 15.75 10 C 15.75 9.586 15.414 9.25 15 9.25 H 12.75 V 7 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
