import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security11`
 *
 * - Category: `Security`
 * - Animation preset: `lock-snap`
 */
export function Security11({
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
      <path d="M 12 15 V 19 M 12 15 C 10.895 15 10 14.105 10 13 C 10 11.895 10.895 11 12 11 C 13.105 11 14 11.895 14 13 C 14 14.105 13.105 15 12 15 Z M 7 8.114 C 7.675 8 8.558 8 10 8 H 14 C 15.442 8 16.325 8 17 8.114 M 7 8.114 C 6.804 8.147 6.625 8.19 6.455 8.245 C 4.933 8.739 3.739 9.933 3.245 11.455 C 3 12.208 3 13.139 3 15 C 3 16.861 3 17.792 3.245 18.545 C 3.739 20.067 4.933 21.261 6.455 21.755 C 7.208 22 8.139 22 10 22 H 14 C 15.861 22 16.792 22 17.545 21.755 C 19.067 21.261 20.261 20.067 20.755 18.545 C 21 17.792 21 16.861 21 15 C 21 13.139 21 12.208 20.755 11.455 C 20.261 9.933 19.067 8.739 17.545 8.245 C 17.375 8.19 17.196 8.147 17 8.114 M 7 8.114 V 8 V 7 C 7 4.239 9.239 2 12 2 C 14.761 2 17 4.239 17 7 V 8 V 8.114" />
    </svg>
  );
}
