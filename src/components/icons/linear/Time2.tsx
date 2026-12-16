import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Calendar (`Time2`)
 *
 * - Category: `Time`
 * - Animation preset: `doc-flip`
 */
export function Time2({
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
      <path d="M 19 12 C 19 14.8 19 16.2 18.455 17.27 C 17.976 18.211 17.211 18.976 16.27 19.455 C 15.2 20 13.8 20 11 20 C 8.2 20 6.8 20 5.73 19.455 C 4.789 18.976 4.024 18.211 3.545 17.27 C 3 16.2 3 14.8 3 12 C 3 9.2 3 7.8 3.545 6.73 C 4.024 5.789 4.789 5.024 5.73 4.545 C 6.8 4 8.2 4 11 4 C 13.8 4 15.2 4 16.27 4.545 C 17.211 5.024 17.976 5.789 18.455 6.73 C 19 7.8 19 9.2 19 12 Z M 19 12 H 21 M 11 8 V 11.5 C 11 12.328 11.672 13 12.5 13 H 14 M 7 2 H 15 M 7 22 H 15" />
    </svg>
  );
}
