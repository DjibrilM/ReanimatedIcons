import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia28`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export function Multimedia28({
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
      <path d="M 10.397 3.895 C 11.457 3.702 12.543 3.702 13.603 3.895 C 18.366 4.761 21.58 9.253 20.862 14.04 L 20.854 14.095 C 19.403 14.171 18.25 15.371 18.25 16.841 V 18.841 C 18.25 20.36 19.481 21.591 21 21.591 C 22.519 21.591 23.75 20.36 23.75 18.841 V 16.841 C 23.75 15.8 23.172 14.895 22.32 14.428 L 22.345 14.263 C 23.183 8.674 19.431 3.43 13.871 2.419 C 12.634 2.194 11.366 2.194 10.129 2.419 C 4.569 3.43 0.817 8.674 1.655 14.263 L 1.68 14.428 C 0.828 14.895 0.25 15.8 0.25 16.841 V 18.841 C 0.25 20.36 1.481 21.591 3 21.591 C 4.519 21.591 5.75 20.36 5.75 18.841 V 16.841 C 5.75 15.371 4.597 14.171 3.146 14.095 L 3.138 14.04 C 2.42 9.253 5.634 4.761 10.397 3.895 Z" />
    </svg>
  );
}
