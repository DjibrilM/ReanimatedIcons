import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential95`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential95({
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
      <path d="M 11.27 13.389 C 15.27 20.317 22.785 18.288 18.002 21.049 C 13.219 23.811 7.103 22.172 4.341 17.389 C 1.58 12.606 3.219 6.49 8.002 3.729 C 12.785 0.967 7.27 6.461 11.27 13.389 Z" />
    </svg>
  );
}
