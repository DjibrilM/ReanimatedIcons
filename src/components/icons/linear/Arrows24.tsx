import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows24`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows24({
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
      <path d="M 4 12 L 20 12 M 20 12 C 20 11.895 19.993 11.791 19.98 11.687 C 19.872 10.837 19.169 10.141 17.763 8.747 L 16 7 M 20 12 C 20 12.105 19.993 12.209 19.98 12.313 C 19.872 13.163 19.169 13.859 17.763 15.253 L 16 17" />
    </svg>
  );
}
