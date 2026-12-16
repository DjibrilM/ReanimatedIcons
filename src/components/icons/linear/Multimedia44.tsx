import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia44`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia44({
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
      <path d="M 12 15 V 9.414 C 12 8.892 11.369 8.631 11 9 L 10 10 M 4.245 15.545 C 4 14.792 4 13.861 4 12 C 4 10.139 4 9.208 4.245 8.455 C 4.739 6.933 5.933 5.739 7.455 5.245 C 8.208 5 9.139 5 11 5 H 14.899 C 15.43 5 15.664 4.332 15.25 4 L 14 3 M 19.755 8.455 C 20 9.208 20 10.139 20 12 C 20 13.861 20 14.792 19.755 15.545 C 19.261 17.067 18.067 18.261 16.545 18.755 C 15.792 19 14.861 19 13 19 H 11 C 10.238 19 9.632 19 9.131 18.983 C 8.749 18.97 8.441 19.625 8.727 19.878 L 10 21" />
    </svg>
  );
}
