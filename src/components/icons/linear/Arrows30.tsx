import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows30`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export function Arrows30({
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
      <path d="M 12 21 L 12 10 M 9.135 10 L 14.865 10 C 16.524 10 17.462 8.095 16.449 6.78 L 13.585 3.059 C 12.784 2.019 11.216 2.019 10.415 3.059 L 7.551 6.78 C 6.538 8.095 7.476 10 9.135 10 Z" />
    </svg>
  );
}
