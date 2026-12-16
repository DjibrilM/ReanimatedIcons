import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows21`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export function Arrows21({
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
      <path d="M 12 4 L 12 20 M 12 20 C 12.105 20 12.209 19.993 12.313 19.98 C 13.163 19.872 13.859 19.169 15.253 17.763 L 15.253 17.763 L 17 16 M 12 20 C 11.895 20 11.791 19.993 11.687 19.98 C 10.837 19.872 10.141 19.169 8.747 17.763 L 7 16" />
    </svg>
  );
}
