import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows38`
 *
 * - Category: `Arrows`
 * - Animation preset: `spin-refresh`
 */
export function Arrows38({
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
      <path d="M 2 12 C 2 6.477 6.477 2 12 2 C 15.041 2 17.766 3.358 19.6 5.5 M 22 12 C 22 17.523 17.523 22 12 22 C 8.959 22 6.234 20.642 4.4 18.5 M 20.656 1 L 20.665 2.986 C 20.672 4.569 20.675 5.361 20.256 5.903 C 20.154 6.035 20.035 6.154 19.902 6.257 C 19.36 6.676 18.568 6.673 16.985 6.666 L 14.999 6.657 M 3.262 22.92 L 3.253 20.934 C 3.246 19.35 3.242 18.559 3.662 18.017 C 3.764 17.884 3.883 17.765 4.016 17.662 C 4.558 17.243 5.349 17.247 6.933 17.254 H 6.933 L 8.919 17.263" />
    </svg>
  );
}
