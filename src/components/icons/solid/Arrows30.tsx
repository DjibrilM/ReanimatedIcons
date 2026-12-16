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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 12 22.472 C 12.414 22.472 12.75 22.136 12.75 21.722 L 12.75 11.472 H 14.865 C 17.147 11.472 18.436 8.853 17.044 7.044 L 14.179 3.323 C 13.078 1.893 10.922 1.893 9.821 3.323 L 6.956 7.044 C 5.564 8.853 6.853 11.472 9.135 11.472 H 11.25 L 11.25 21.722 C 11.25 22.136 11.586 22.472 12 22.472 Z" />
    </svg>
  );
}
