import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential71`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-down`
 */
export function Essential71({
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
      <path d="M 16 17.201 L 15.6 16.801 C 13.612 14.812 10.388 14.812 8.4 16.801 L 8 17.201 M 19 13.201 L 18.3 12.501 C 14.821 9.021 9.179 9.021 5.7 12.501 L 5 13.201 M 23 9.201 L 21.9 8.101 C 16.432 2.633 7.568 2.633 2.1 8.101 L 1 9.201" />
      <path d="M 13 21 C 13 21.552 12.552 22 12 22 C 11.448 22 11 21.552 11 21 C 11 20.448 11.448 20 12 20 C 12.552 20 13 20.448 13 21 Z" />
    </svg>
  );
}
