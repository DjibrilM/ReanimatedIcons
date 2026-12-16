import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows18`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export function Arrows18({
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
      <path d="M 7 14 L 8.747 12.237 C 10.141 10.831 10.837 10.128 11.687 10.02 C 11.895 9.993 12.105 9.993 12.313 10.02 C 13.163 10.128 13.859 10.831 15.253 12.237 L 17 14 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
