import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia42`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia42({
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
      <path d="M 4.245 15.545 C 4 14.792 4 13.861 4 12 C 4 10.139 4 9.208 4.245 8.455 C 4.739 6.933 5.933 5.739 7.455 5.245 C 8.208 5 9.139 5 11 5 C 11.719 5 12.069 4.121 11.546 3.627 L 10.75 2.875 M 18.755 8 C 19 8.753 19 9.684 19 11.545 C 19 13.406 19 14.337 18.755 15.09 C 18.261 16.612 17.067 17.806 15.545 18.3 C 14.792 18.545 13.861 18.545 12 18.545 C 11.281 18.545 10.931 19.424 11.454 19.918 L 12.25 20.67 M 12 15 V 9.414 C 12 8.892 11.369 8.631 11 9 L 10 10" />
    </svg>
  );
}
