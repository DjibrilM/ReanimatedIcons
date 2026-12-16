import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows35`
 *
 * - Category: `Arrows`
 * - Animation preset: `spin-refresh`
 */
export function Arrows35({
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
      <path d="M 22 13 C 22 18.523 17.523 23 12 23 C 6.477 23 2 18.523 2 13 C 2 7.477 6.477 3 12 3 C 14.252 3 16.329 3.744 18.001 5 C 18.758 5.569 19.431 6.242 20 6.999 L 20.091 7.091 M 20.657 2 L 20.666 3.986 C 20.673 5.569 20.676 6.361 20.257 6.903 C 20.206 6.969 20.15 7.032 20.091 7.091 M 15 7.657 L 16.986 7.666 C 18.569 7.673 19.361 7.676 19.903 7.257 C 19.969 7.206 20.032 7.15 20.091 7.091" />
    </svg>
  );
}
