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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 20 9.609 C 20 12.476 17.091 16.755 14.781 19.7 C 13.576 21.237 12.973 22.005 12 22.005 C 11.027 22.005 10.424 21.237 9.219 19.7 C 6.909 16.755 4 12.476 4 9.609 C 4 4.854 7.582 1 12 1 C 16.418 1 20 4.854 20 9.609 Z M 9 10 C 9 11.657 10.343 13 12 13 C 13.657 13 15 11.657 15 10 C 15 8.343 13.657 7 12 7 C 10.343 7 9 8.343 9 10 Z" />
    </svg>
  );
}
