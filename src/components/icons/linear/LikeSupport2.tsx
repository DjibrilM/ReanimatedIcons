import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Dislike (`LikeSupport2`)
 *
 * - Category: `LikeSupport`
 * - Animation preset: `thumb-down`
 */
export function LikeSupport2({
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
      <path d="M 5.5 4 C 4.119 4 3 5.119 3 6.5 V 14.5 C 3 15.881 4.119 17 5.5 17 C 6.881 17 8 15.881 8 14.5 V 6.5 C 8 5.119 6.881 4 5.5 4 Z M 9.345 16.185 L 11.575 19.81 C 11.839 20.239 12.307 20.5 12.81 20.5 C 13.699 20.5 14.378 19.708 14.243 18.83 L 14 17.25 C 13.737 15.541 15.059 14 16.788 14 H 17.478 C 20.015 14 21.665 11.33 20.53 9.061 L 19.382 6.764 C 18.535 5.07 16.804 4 14.91 4 H 12 C 9.791 4 8 5.791 8 8 V 11.434 C 8 12.577 8 13.148 8.125 13.697 C 8.163 13.864 8.21 14.03 8.266 14.192 C 8.447 14.726 8.746 15.212 9.345 16.185 Z" />
    </svg>
  );
}
