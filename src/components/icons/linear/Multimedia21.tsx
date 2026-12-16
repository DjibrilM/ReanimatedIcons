import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia21`
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export function Multimedia21({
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
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 12 16 C 11.07 16 10.605 16 10.224 15.898 C 9.188 15.62 8.38 14.812 8.102 13.776 C 8 13.395 8 12.93 8 12 C 8 11.07 8 10.605 8.102 10.224 C 8.38 9.188 9.188 8.38 10.224 8.102 C 10.605 8 11.07 8 12 8 C 12.93 8 13.395 8 13.776 8.102 C 14.812 8.38 15.62 9.188 15.898 10.224 C 16 10.605 16 11.07 16 12 C 16 12.93 16 13.395 15.898 13.776 C 15.62 14.812 14.812 15.62 13.776 15.898 C 13.395 16 12.93 16 12 16 Z" />
    </svg>
  );
}
