import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential93`
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 */
export function Essential93({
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
      <path d="M 12 1 V 3 M 12 21 V 23 M 23 12 H 21 M 3 12 H 1 M 19.778 4.222 L 18.364 5.636 M 5.636 18.364 L 4.222 19.778 M 19.778 19.778 L 18.364 18.364 M 5.636 5.636 L 4.222 4.222 M 18 12 C 18 15.314 15.314 18 12 18 C 8.686 18 6 15.314 6 12 C 6 8.686 8.686 6 12 6 C 15.314 6 18 8.686 18 12 Z" />
    </svg>
  );
}
