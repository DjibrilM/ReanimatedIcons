import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Location (`Location1`)
 *
 * - Category: `Location`
 * - Animation preset: `pin-sparkle`
 * - Aliases: MapPin
 */
export function Location1({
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
      <path d="M 14.781 19.7 C 17.091 16.755 20 12.476 20 9.609 C 20 4.854 16.418 1 12 1 C 7.582 1 4 4.854 4 9.609 C 4 12.476 6.909 16.755 9.219 19.7 C 10.424 21.237 11.027 22.005 12 22.005 C 12.973 22.005 13.576 21.237 14.781 19.7 Z M 12 13 C 10.343 13 9 11.657 9 10 C 9 8.343 10.343 7 12 7 C 13.657 7 15 8.343 15 10 C 15 11.657 13.657 13 12 13 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
