import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows20`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows20({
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
      <path d="M 10 7 L 11.763 8.747 C 13.169 10.141 13.872 10.837 13.98 11.687 C 14.007 11.895 14.007 12.105 13.98 12.313 C 13.872 13.163 13.169 13.859 11.763 15.253 L 10 17 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
