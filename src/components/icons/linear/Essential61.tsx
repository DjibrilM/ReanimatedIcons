import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential61`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential61({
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
      <path d="M 16 7 L 8 7 M 9 19.513 V 15.336 C 9 13.975 8.412 12.676 7.379 11.756 L 4.126 8.86 C 3.409 8.221 3 7.319 3 6.373 C 3 4.51 4.555 3 6.472 3 H 17.584 C 19.471 3 21 4.486 21 6.318 C 21 7.294 20.558 8.22 19.791 8.851 L 16.27 11.744 C 15.148 12.667 14.5 14.023 14.5 15.452 V 17.182 C 14.5 18.036 14.079 18.839 13.367 19.342 L 11.426 20.714 C 10.416 21.427 9 20.726 9 19.513 Z" />
    </svg>
  );
}
