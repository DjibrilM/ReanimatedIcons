import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows23`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export function Arrows23({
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
      <path d="M 20 12 H 4 M 4 12 C 4 12.105 4.007 12.209 4.02 12.313 C 4.128 13.163 4.831 13.859 6.237 15.253 L 8 17 M 4 12 C 4 11.895 4.007 11.791 4.02 11.687 C 4.128 10.837 4.831 10.141 6.237 8.747 L 6.237 8.747 L 8 7" />
    </svg>
  );
}
