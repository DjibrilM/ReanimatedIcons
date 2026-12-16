import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows32`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows32({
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
      <path d="M 2 11.62 C 2 11.205 2.336 10.87 2.75 10.87 L 13 10.87 L 13 8.755 C 13 6.473 15.619 5.184 17.427 6.576 L 21.149 9.44 C 22.579 10.541 22.579 12.698 21.149 13.799 L 17.427 16.663 C 15.619 18.055 13 16.766 13 14.484 L 13 12.37 L 2.75 12.37 C 2.336 12.37 2 12.034 2 11.62 Z" />
    </svg>
  );
}
