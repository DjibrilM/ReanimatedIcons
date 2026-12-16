import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows17`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export function Arrows17({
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
      <path d="M 17 10 L 15.253 11.763 C 13.859 13.169 13.163 13.872 12.313 13.98 C 12.105 14.007 11.895 14.007 11.687 13.98 C 10.837 13.872 10.141 13.169 8.747 11.763 L 7 10 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
