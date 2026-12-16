import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport10`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `love-bubble`
 */
export function LikeSupport10({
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
      <path d="M 12.669 18.951 L 10.058 20.815 C 9.163 21.455 7.987 20.531 8.396 19.51 C 8.685 18.787 8.153 18 7.373 18 H 6.772 C 4.689 18 3 16.311 3 14.228 V 10 C 3 7.2 3 5.8 3.545 4.73 C 4.024 3.789 4.789 3.024 5.73 2.545 C 6.8 2 8.2 2 11 2 H 13 C 15.8 2 17.2 2 18.27 2.545 C 19.211 3.024 19.976 3.789 20.455 4.73 C 21 5.8 21 7.2 21 10 V 12.699 C 21 12.978 21 13.118 20.994 13.236 C 20.872 15.812 18.812 17.872 16.236 17.994 C 16.118 18 15.962 18 15.65 18 C 15.608 18 15.586 18 15.57 18 C 14.55 18.007 13.556 18.325 12.722 18.913 C 12.709 18.922 12.696 18.932 12.669 18.951 Z M 12.8 6.573 C 13.637 6.042 14.989 5.54 16.156 6.73 C 18.926 9.556 14.175 15 12 15 C 9.825 15 5.074 9.556 7.844 6.73 C 9.011 5.54 10.363 6.042 11.2 6.573 C 11.672 6.873 12.327 6.873 12.8 6.573 Z" />
    </svg>
  );
}
