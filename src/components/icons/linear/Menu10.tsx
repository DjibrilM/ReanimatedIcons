import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Menu10`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export function Menu10({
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
      <path d="M 14 12 C 14 13.105 13.105 14 12 14 C 10.895 14 10 13.105 10 12 C 10 10.895 10.895 10 12 10 C 13.105 10 14 10.895 14 12 Z M 14 4 C 14 5.105 13.105 6 12 6 C 10.895 6 10 5.105 10 4 C 10 2.895 10.895 2 12 2 C 13.105 2 14 2.895 14 4 Z M 14 20 C 14 21.105 13.105 22 12 22 C 10.895 22 10 21.105 10 20 C 10 18.895 10.895 18 12 18 C 13.105 18 14 18.895 14 20 Z" />
    </svg>
  );
}
