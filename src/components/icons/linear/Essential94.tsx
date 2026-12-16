import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential94`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-up`
 */
export function Essential94({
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
      <path d="M 19.778 4.222 L 18.364 5.636 M 5.636 5.636 L 4.222 4.222 M 4 12 H 2 M 12 2 V 4 M 22 12 H 20 M 4 15 H 20 M 7 12 C 7 9.239 9.239 7 12 7 C 14.761 7 17 9.239 17 12 M 7 19 H 17 M 10 23 H 14" />
    </svg>
  );
}
