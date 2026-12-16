import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows19`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export function Arrows19({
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
      <path d="M 14 17 L 12.237 15.253 C 10.831 13.859 10.128 13.163 10.02 12.313 C 9.993 12.105 9.993 11.895 10.02 11.687 C 10.128 10.837 10.831 10.141 12.237 8.747 L 14 7 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
