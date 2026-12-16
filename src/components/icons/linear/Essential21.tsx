import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential21`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential21({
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
      <path d="M 9 9 H 15 M 13.979 19.697 C 13.339 19.147 13.018 18.873 12.666 18.748 C 12.235 18.596 11.765 18.596 11.334 18.748 C 10.982 18.873 10.661 19.147 10.021 19.697 C 8.565 20.944 7.837 21.568 7.23 21.638 C 6.488 21.724 5.76 21.389 5.342 20.77 C 5 20.263 5 19.304 5 17.387 V 10 C 5 8.139 5 7.208 5.245 6.455 C 5.739 4.933 6.933 3.739 8.455 3.245 C 9.208 3 10.139 3 12 3 C 13.861 3 14.792 3 15.545 3.245 C 17.067 3.739 18.261 4.933 18.755 6.455 C 19 7.208 19 8.139 19 10 V 17.387 C 19 19.304 19 20.263 18.658 20.77 C 18.24 21.389 17.512 21.724 16.77 21.638 C 16.163 21.568 15.435 20.944 13.979 19.697 Z" />
    </svg>
  );
}
