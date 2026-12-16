import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security33`
 *
 * - Category: `Security`
 * - Animation preset: `scan-laser`
 */
export function Security33({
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
      <path d="M 10 2.25 C 8.9 2.75 7.5 3.6 5.6 4.7 C 3.8 5.75 2.6 6.8 2.5 10 M 14 2.25 C 15.1 2.75 16.5 3.6 18.4 4.7 C 20.2 5.75 21.4 6.8 21.5 10 M 10 21.75 C 8.9 21.25 7.5 20.4 5.6 19.3 C 3.8 18.25 2.6 17.2 2.5 14.5 M 14 21.75 C 15.1 21.25 16.5 20.4 18.4 19.3 C 20.2 18.25 21.4 17.2 21.5 14.5 M 1 14 H 23 M 7.75 10.25 C 7.75 8.317 9.317 6.75 11.25 6.75 H 12.75 C 14.683 6.75 16.25 8.317 16.25 10.25 M 7.75 14 C 7.75 15.933 9.317 17.5 11.25 17.5 H 12.75 C 14.683 17.5 16.25 15.933 16.25 14" />
    </svg>
  );
}
