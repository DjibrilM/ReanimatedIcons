import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia26`
 *
 * - Category: `Multimedia`
 * - Animation preset: `pause-bars`
 */
export function Multimedia26({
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
      <path d="M 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 C 8.586 2.25 8.25 2.586 8.25 3 V 21 C 8.25 21.414 8.586 21.75 9 21.75 C 9.414 21.75 9.75 21.414 9.75 21 L 9.75 3 Z" />
      <path d="M 15.75 3 C 15.75 2.586 15.414 2.25 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 L 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 C 15.414 21.75 15.75 21.414 15.75 21 L 15.75 3 Z" />
    </svg>
  );
}
