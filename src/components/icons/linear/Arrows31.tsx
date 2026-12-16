import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows31`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export function Arrows31({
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
      <path d="M 21 12 L 10 12 M 10 14.865 L 10 9.135 C 10 7.476 8.095 6.538 6.78 7.55 L 3.059 10.415 C 2.019 11.216 2.019 12.784 3.059 13.585 L 6.78 16.449 C 8.095 17.462 10 16.524 10 14.865 Z" />
    </svg>
  );
}
