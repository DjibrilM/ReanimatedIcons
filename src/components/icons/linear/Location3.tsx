import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Location3`
 *
 * - Category: `Location`
 * - Animation preset: `pin-check`
 */
export function Location3({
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
      <path d="M 15 8 L 12.978 10.509 C 12.177 11.503 11.777 12 11.25 12 C 10.723 12 10.323 11.503 9.522 10.509 L 9 9.862 M 20 9.609 C 20 12.476 17.091 16.755 14.781 19.7 C 13.576 21.237 12.973 22.005 12 22.005 C 11.027 22.005 10.424 21.237 9.219 19.7 C 6.909 16.755 4 12.476 4 9.609 C 4 4.854 7.582 1 12 1 C 16.418 1 20 4.854 20 9.609 Z" />
    </svg>
  );
}
