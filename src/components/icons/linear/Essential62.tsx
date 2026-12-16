import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential62`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential62({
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
      <path d="M 9 20 V 15.7 C 9 14.298 8.412 12.961 7.379 12.014 L 4.126 9.032 C 3.409 8.374 3 7.446 3 6.472 C 3 4.555 4.555 3 6.472 3 H 17.584 C 19.471 3 21 4.529 21 6.416 C 21 7.421 20.558 8.374 19.791 9.023 L 16.27 12.002 C 15.148 12.952 14.5 14.348 14.5 15.819 V 17.6 C 14.5 18.479 14.079 19.306 13.367 19.824 L 11.426 21.235 C 10.416 21.97 9 21.249 9 20 Z" />
    </svg>
  );
}
