import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows22`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export function Arrows22({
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
      <path d="M 12 20 L 12 4 M 12 4 C 11.895 4 11.791 4.007 11.687 4.02 C 10.837 4.128 10.141 4.831 8.747 6.237 L 7 8 M 12 4 C 12.105 4 12.209 4.007 12.313 4.02 C 13.163 4.128 13.859 4.831 15.253 6.237 L 17 8" />
    </svg>
  );
}
