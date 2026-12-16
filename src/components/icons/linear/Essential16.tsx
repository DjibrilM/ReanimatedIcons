import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential16`
 *
 * - Category: `Essential`
 * - Animation preset: `search-lens`
 */
export function Essential16({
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
      <path d="M 19 19 L 23 23 M 9.218 5.062 C 7.078 5.4 5.4 7.078 5.062 9.218 M 11 20 C 6.029 20 2 15.971 2 11 C 2 6.029 6.029 2 11 2 C 15.971 2 20 6.029 20 11 C 20 15.971 15.971 20 11 20 Z" />
    </svg>
  );
}
