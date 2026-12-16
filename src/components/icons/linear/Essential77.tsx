import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential77`
 *
 * - Category: `Essential`
 * - Animation preset: `shutter-snap`
 */
export function Essential77({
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
      <path d="M 12 19 C 10.139 19 9.208 19 8.455 18.755 C 6.933 18.261 5.739 17.067 5.245 15.545 C 5 14.792 5 13.861 5 12 M 12 19 C 13.861 19 14.792 19 15.545 18.755 C 17.067 18.261 18.261 17.067 18.755 15.545 C 19 14.792 19 13.861 19 12 M 12 19 V 23 M 5 12 C 5 10.139 5 9.208 5.245 8.455 C 5.739 6.933 6.933 5.739 8.455 5.245 C 9.208 5 10.139 5 12 5 M 5 12 H 1 M 19 12 C 19 10.139 19 9.208 18.755 8.455 C 18.261 6.933 17.067 5.739 15.545 5.245 C 14.792 5 13.861 5 12 5 M 19 12 H 23 M 12 5 V 1" />
      <path d="M 11 12 C 11 12.552 11.448 13 12 13 C 12.552 13 13 12.552 13 12 C 13 11.448 12.552 11 12 11 C 11.448 11 11 11.448 11 12 Z" />
      <path d="M 11 12 C 11 12.552 11.448 13 12 13 C 12.552 13 13 12.552 13 12 C 13 11.448 12.552 11 12 11 C 11.448 11 11 11.448 11 12 Z" />
    </svg>
  );
}
