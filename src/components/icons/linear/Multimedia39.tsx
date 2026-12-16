import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia39`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia39({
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
      <path d="M 22 13 C 22 18.523 17.523 23 12 23 C 6.477 23 2 18.523 2 13 C 2 7.477 6.477 3 12 3 C 14.252 3 16.329 3.744 18.001 5 C 18.758 5.569 19.431 6.242 20 6.999 L 20.131 7.131 M 15.08 7.657 L 17.066 7.666 C 18.65 7.673 19.442 7.676 19.983 7.257 C 20.034 7.217 20.084 7.175 20.131 7.131 C 20.206 7.06 20.275 6.984 20.338 6.903 C 20.757 6.361 20.753 5.569 20.746 3.986 L 20.737 2 M 14.76 10 H 11 C 9.895 10 9 10.895 9 12 V 13 C 9 13.552 9.448 14 10 14 H 14 C 14.552 14 15 14.448 15 15 V 16 C 15 17.105 14.105 18 13 18 H 9" />
    </svg>
  );
}
