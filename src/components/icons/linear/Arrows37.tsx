import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows37`
 *
 * - Category: `Arrows`
 * - Animation preset: `spin-refresh`
 */
export function Arrows37({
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
      <path d="M 2 12 C 2 17.523 6.477 22 12 22 C 15.041 22 17.766 20.642 19.6 18.5 L 20.114 17.851 M 22 12 C 22 6.477 17.523 2 12 2 C 8.959 2 6.234 3.358 4.4 5.5 L 3.83 6.092 M 8.92 6.657 L 6.934 6.666 H 6.934 C 5.35 6.673 4.558 6.676 4.017 6.257 C 3.951 6.206 3.888 6.151 3.83 6.092 C 3.77 6.033 3.714 5.969 3.662 5.903 C 3.243 5.361 3.247 4.569 3.254 2.986 L 3.263 1 M 20.657 22.92 L 20.666 20.934 C 20.673 19.35 20.676 18.559 20.257 18.017 C 20.212 17.959 20.164 17.904 20.114 17.851 M 15 17.263 L 16.986 17.254 H 16.986 C 18.569 17.247 19.361 17.243 19.903 17.662 C 19.977 17.72 20.048 17.783 20.114 17.851" />
    </svg>
  );
}
