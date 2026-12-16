import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia25`
 *
 * - Category: `Multimedia`
 * - Animation preset: `pause-bars`
 */
export function Multimedia25({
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
      <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 17.937 17.937 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z M 10.75 8 C 10.75 7.586 10.414 7.25 10 7.25 C 9.586 7.25 9.25 7.586 9.25 8 V 16 C 9.25 16.414 9.586 16.75 10 16.75 C 10.414 16.75 10.75 16.414 10.75 16 V 8 Z M 14.75 8 C 14.75 7.586 14.414 7.25 14 7.25 C 13.586 7.25 13.25 7.586 13.25 8 V 16 C 13.25 16.414 13.586 16.75 14 16.75 C 14.414 16.75 14.75 16.414 14.75 16 V 8 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
