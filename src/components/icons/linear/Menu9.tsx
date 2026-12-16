import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Menu9`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export function Menu9({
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
      <path d="M 12 10 C 13.105 10 14 10.895 14 12 C 14 13.105 13.105 14 12 14 C 10.895 14 10 13.105 10 12 C 10 10.895 10.895 10 12 10 Z M 4 10 C 5.105 10 6 10.895 6 12 C 6 13.105 5.105 14 4 14 C 2.895 14 2 13.105 2 12 C 2 10.895 2.895 10 4 10 Z M 20 10 C 21.105 10 22 10.895 22 12 C 22 13.105 21.105 14 20 14 C 18.895 14 18 13.105 18 12 C 18 10.895 18.895 10 20 10 Z" />
    </svg>
  );
}
