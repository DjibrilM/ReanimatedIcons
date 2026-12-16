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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 8.345 16.185 L 10.575 19.81 C 10.839 20.239 11.307 20.5 11.81 20.5 C 12.699 20.5 13.378 19.708 13.243 18.83 L 13 17.25 C 12.737 15.541 14.059 14 15.788 14 H 16.478 C 19.015 14 20.665 11.33 19.53 9.061 L 18.382 6.764 C 17.535 5.07 15.804 4 13.91 4 H 11 C 9.652 4 8.46 4.667 7.735 5.688 C 7.745 5.791 7.75 5.895 7.75 6 V 14 C 7.75 14.331 7.701 14.65 7.609 14.951 C 7.786 15.277 8.022 15.66 8.345 16.185 Z" />
      <path d="M 6.25 6 C 6.25 5.034 5.466 4.25 4.5 4.25 C 3.534 4.25 2.75 5.034 2.75 6 V 14 C 2.75 14.966 3.534 15.75 4.5 15.75 C 5.466 15.75 6.25 14.966 6.25 14 V 6 Z" />
    </svg>
  );
}
