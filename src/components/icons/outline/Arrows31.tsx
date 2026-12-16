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
      <path d="M 7.323 6.956 C 9.131 5.564 11.75 6.853 11.75 9.135 V 11.25 L 22 11.25 C 22.414 11.25 22.75 11.586 22.75 12 C 22.75 12.414 22.414 12.75 22 12.75 L 11.75 12.75 V 14.865 C 11.75 17.147 9.131 18.436 7.323 17.044 L 3.601 14.179 C 2.171 13.078 2.171 10.922 3.601 9.821 L 7.323 6.956 Z M 8.238 8.145 C 9.06 7.512 10.25 8.098 10.25 9.135 L 10.25 12 L 10.25 14.865 C 10.25 15.902 9.06 16.488 8.238 15.855 L 4.516 12.991 C 3.866 12.49 3.866 11.51 4.516 11.01 L 8.238 8.145 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
