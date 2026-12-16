import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security9`
 *
 * - Category: `Security`
 * - Animation preset: `lock-snap`
 */
export function Security9({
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
      <path d="M 6.25 7 C 6.25 3.824 8.824 1.25 12 1.25 C 15.176 1.25 17.75 3.824 17.75 7 V 8.114 C 17.75 8.181 17.741 8.245 17.725 8.307 C 19.161 8.835 20.28 9.993 20.755 11.455 C 21 12.208 21 13.139 21 15 C 21 16.861 21 17.792 20.755 18.545 C 20.261 20.067 19.067 21.261 17.545 21.755 C 16.792 22 15.861 22 14 22 H 10 C 8.139 22 7.208 22 6.455 21.755 C 4.933 21.261 3.739 20.067 3.245 18.545 C 3 17.792 3 16.861 3 15 C 3 13.139 3 12.208 3.245 11.455 C 3.72 9.993 4.839 8.835 6.275 8.307 C 6.259 8.245 6.25 8.181 6.25 8.114 V 7 Z M 7.75 8.034 C 8.32 8 9.035 8 10 8 H 14 C 14.965 8 15.68 8 16.25 8.034 V 7 C 16.25 4.653 14.347 2.75 12 2.75 C 9.653 2.75 7.75 4.653 7.75 7 V 8.034 Z M 12 12.25 C 12.414 12.25 12.75 12.586 12.75 13 V 17 C 12.75 17.414 12.414 17.75 12 17.75 C 11.586 17.75 11.25 17.414 11.25 17 V 13 C 11.25 12.586 11.586 12.25 12 12.25 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
