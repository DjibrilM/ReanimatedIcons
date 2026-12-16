import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security12`
 *
 * - Category: `Security`
 * - Animation preset: `lock-snap`
 */
export function Security12({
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
      <path d="M 15.001 3 C 14.165 2.372 13.126 2 12 2 C 9.239 2 7 4.239 7 7 V 8.114 M 7 8.114 C 7.675 8 8.558 8 10 8 H 14 C 15.861 8 16.792 8 17.545 8.245 C 19.067 8.739 20.261 9.933 20.755 11.455 C 21 12.208 21 13.139 21 15 C 21 16.861 21 17.792 20.755 18.545 C 20.261 20.067 19.067 21.261 17.545 21.755 C 16.792 22 15.861 22 14 22 H 10 C 8.139 22 7.208 22 6.455 21.755 C 4.933 21.261 3.739 20.067 3.245 18.545 C 3 17.792 3 16.861 3 15 C 3 13.139 3 12.208 3.245 11.455 C 3.739 9.933 4.933 8.739 6.455 8.245 C 6.625 8.19 6.803 8.147 7 8.114 Z M 12 15 V 19 M 12 15 C 10.895 15 10 14.105 10 13 C 10 11.895 10.895 11 12 11 C 13.105 11 14 11.895 14 13 C 14 14.105 13.105 15 12 15 Z" />
    </svg>
  );
}
