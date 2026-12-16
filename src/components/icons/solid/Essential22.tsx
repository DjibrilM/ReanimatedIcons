import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential22`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential22({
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
      <path d="M 5.245 6.455 C 5 7.208 5 8.139 5 10 V 17.387 C 5 19.304 5 20.263 5.342 20.77 C 5.76 21.389 6.488 21.724 7.23 21.638 C 7.837 21.568 8.565 20.944 10.021 19.697 C 10.661 19.147 10.982 18.873 11.334 18.748 C 11.765 18.596 12.235 18.596 12.666 18.748 C 13.018 18.873 13.339 19.147 13.979 19.697 C 15.435 20.944 16.163 21.568 16.77 21.638 C 17.512 21.724 18.24 21.389 18.658 20.77 C 19 20.263 19 19.304 19 17.387 V 10 C 19 8.139 19 7.208 18.755 6.455 C 18.261 4.933 17.067 3.739 15.545 3.245 C 14.792 3 13.861 3 12 3 C 10.139 3 9.208 3 8.455 3.245 C 6.933 3.739 5.739 4.933 5.245 6.455 Z M 12 5.25 C 11.586 5.25 11.25 5.586 11.25 6 C 11.25 6.414 11.586 6.75 12 6.75 C 13.795 6.75 15.25 8.205 15.25 10 C 15.25 10.414 15.586 10.75 16 10.75 C 16.414 10.75 16.75 10.414 16.75 10 C 16.75 7.377 14.623 5.25 12 5.25 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
