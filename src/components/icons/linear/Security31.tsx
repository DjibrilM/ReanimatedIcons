import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security31`
 *
 * - Category: `Security`
 * - Animation preset: `scan-laser`
 */
export function Security31({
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
      <path d="M 12 20 C 8.213 20 4.918 16.239 3.221 13.875 C 2.632 13.054 2.337 12.644 2.337 12 C 2.337 11.356 2.632 10.946 3.221 10.125 C 4.918 7.761 8.213 4 12 4 C 15.787 4 19.082 7.761 20.779 10.125 C 21.369 10.946 21.663 11.356 21.663 12 C 21.663 12.644 21.369 13.054 20.779 13.875 C 19.082 16.239 15.787 20 12 20 Z M 9 12 C 9 13.657 10.343 15 12 15 C 13.657 15 15 13.657 15 12 C 15 10.343 13.657 9 12 9 C 10.343 9 9 10.343 9 12 Z" />
    </svg>
  );
}
