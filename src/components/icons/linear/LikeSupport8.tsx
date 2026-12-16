import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport8`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `love-bubble`
 */
export function LikeSupport8({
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
      <path d="M 11.669 18.951 L 9.058 20.815 C 8.163 21.455 6.987 20.531 7.396 19.51 C 7.685 18.787 7.153 18 6.373 18 H 5.772 C 3.689 18 2 16.311 2 14.228 V 10 C 2 7.2 2 5.8 2.545 4.73 C 3.024 3.789 3.789 3.024 4.73 2.545 C 5.8 2 7.2 2 10 2 H 14 C 16.8 2 18.2 2 19.27 2.545 C 20.211 3.024 20.976 3.789 21.455 4.73 C 22 5.8 22 7.2 22 10 V 11.184 C 22 12.873 22 13.718 21.798 14.407 C 21.319 16.041 20.041 17.319 18.407 17.798 C 17.718 18 16.873 18 15.184 18 H 14.635 C 14.603 18 14.586 18 14.57 18 C 13.55 18.007 12.556 18.325 11.722 18.913 C 11.709 18.922 11.696 18.932 11.669 18.951 Z M 12.8 6.573 C 13.637 6.042 14.989 5.54 16.156 6.73 C 18.926 9.556 14.175 15 12 15 C 9.825 15 5.074 9.556 7.844 6.73 C 9.011 5.54 10.363 6.042 11.2 6.573 C 11.672 6.873 12.327 6.873 12.8 6.573 Z" />
    </svg>
  );
}
