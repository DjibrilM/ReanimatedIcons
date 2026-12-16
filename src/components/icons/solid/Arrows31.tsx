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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 22 11.62 C 22 11.205 21.664 10.87 21.25 10.87 L 11 10.87 L 11 8.755 C 11 6.473 8.381 5.184 6.573 6.576 L 2.851 9.44 C 1.421 10.541 1.421 12.698 2.851 13.799 L 6.573 16.663 C 8.381 18.055 11 16.766 11 14.484 L 11 12.37 L 21.25 12.37 C 21.664 12.37 22 12.034 22 11.62 Z" />
    </svg>
  );
}
