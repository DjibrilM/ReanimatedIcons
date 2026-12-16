import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential91`
 *
 * - Category: `Essential`
 * - Animation preset: `seal-pop`
 */
export function Essential91({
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
      <path d="M 6 14.292 C 7.466 15.953 9.611 17 12 17 C 14.389 17 16.534 15.952 18 14.292 C 19.245 12.881 20 11.029 20 9 C 20 4.582 16.418 1 12 1 C 7.582 1 4 4.582 4 9 C 4 11.029 4.755 12.882 6 14.292 Z M 18 14.292 L 18 14.313 C 18 14.476 18 14.65 18 14.835 V 20.379 C 18 21.943 18 22.725 17.501 22.948 C 17.002 23.171 16.391 22.662 15.17 21.644 L 14.231 20.862 C 13.167 19.974 12.634 19.531 12 19.531 C 11.366 19.531 10.833 19.974 9.769 20.862 L 8.83 21.644 C 7.609 22.662 6.998 23.171 6.499 22.948 C 6 22.725 6 21.943 6 20.379 V 14.835 C 6 14.642 6 14.462 6 14.292" />
    </svg>
  );
}
