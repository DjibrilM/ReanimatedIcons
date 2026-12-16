import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows25`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export function Arrows25({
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
      <path d="M 17 10 L 15.253 11.763 C 13.859 13.169 13.163 13.872 12.313 13.98 C 12.105 14.007 11.895 14.007 11.687 13.98 C 10.837 13.872 10.141 13.169 8.747 11.763 L 8.747 11.763 L 7 10" />
    </svg>
  );
}
