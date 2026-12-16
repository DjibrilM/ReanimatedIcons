import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport4`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `star-twinkle`
 */
export function LikeSupport4({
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
      <path d="M 16.164 3.276 C 14.854 -0.759 9.146 -0.759 7.836 3.276 C 7.45 4.462 6.345 5.265 5.098 5.265 C 0.856 5.265 -0.908 10.693 2.524 13.186 C 3.533 13.919 3.955 15.218 3.57 16.404 C 2.259 20.438 6.876 23.793 10.308 21.3 C 11.317 20.567 12.683 20.567 13.692 21.3 C 17.124 23.793 21.741 20.438 20.43 16.404 C 20.045 15.218 20.467 13.919 21.476 13.186 C 24.907 10.693 23.144 5.265 18.902 5.265 C 17.655 5.265 16.55 4.462 16.164 3.276 Z" />
    </svg>
  );
}
