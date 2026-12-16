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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 19.5 8.5 C 19.5 12.642 16.142 16 12 16 C 7.858 16 4.5 12.642 4.5 8.5 C 4.5 4.358 7.858 1 12 1 C 16.142 1 19.5 4.358 19.5 8.5 Z" />
      <path d="M 18 15.208 C 16.408 16.633 14.305 17.5 12 17.5 C 9.695 17.5 7.592 16.633 6 15.208 V 19.879 C 6 21.443 6 22.225 6.499 22.448 C 6.998 22.671 7.609 22.162 8.83 21.144 L 9.769 20.362 C 10.833 19.474 11.366 19.031 12 19.031 C 12.634 19.031 13.167 19.474 14.231 20.362 L 15.17 21.144 C 16.391 22.162 17.002 22.671 17.501 22.448 C 18 22.225 18 21.443 18 19.879 V 15.208 Z" />
    </svg>
  );
}
