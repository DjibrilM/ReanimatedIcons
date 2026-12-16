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
      <path d="M 14.179 3.601 C 13.078 2.171 10.922 2.171 9.821 3.601 L 6.956 7.323 C 5.564 9.131 6.853 11.75 9.135 11.75 L 11.25 11.75 L 11.25 22 C 11.25 22.414 11.586 22.75 12 22.75 C 12.414 22.75 12.75 22.414 12.75 22 L 12.75 11.75 H 14.864 C 17.147 11.75 18.436 9.131 17.044 7.323 L 14.179 3.601 Z M 11.009 4.516 C 11.51 3.866 12.49 3.866 12.99 4.516 L 15.855 8.238 C 16.488 9.06 15.902 10.25 14.864 10.25 L 9.135 10.25 C 8.098 10.25 7.512 9.06 8.145 8.238 L 11.009 4.516 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
