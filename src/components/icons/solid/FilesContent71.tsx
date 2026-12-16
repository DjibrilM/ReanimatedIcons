import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent71`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent71({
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
      <path d="M 14 21 H 10 C 8.139 21 7.208 21 6.455 20.755 C 4.933 20.261 3.739 19.067 3.245 17.545 C 3 16.792 3 13.861 3 12 V 5.694 C 3 4.78 3 4.323 3.144 3.97 C 3.287 3.621 3.527 3.338 3.823 3.17 C 4.123 3 4.51 3 5.286 3 C 7.224 3 8.194 3 8.941 3.424 C 9.684 3.846 10.282 4.551 10.64 5.426 L 10.649 5.449 C 10.989 6.279 11.704 6.998 12.6 7.003 C 14.544 7.014 16.97 7.058 17.545 7.245 C 19.067 7.739 20.261 8.933 20.755 10.455 C 21 11.208 21 12.139 21 14 C 21 15.861 21 16.792 20.755 17.545 C 20.261 19.067 19.067 20.261 17.545 20.755 C 16.792 21 15.861 21 14 21 Z M 9 13.25 C 8.586 13.25 8.25 13.586 8.25 14 C 8.25 14.414 8.586 14.75 9 14.75 H 15 C 15.414 14.75 15.75 14.414 15.75 14 C 15.75 13.586 15.414 13.25 15 13.25 H 9 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
