import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows29`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export function Arrows29({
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
      <path d="M 12 3 L 12 14 M 14.865 14 H 9.135 C 7.476 14 6.538 15.905 7.551 17.22 L 10.415 20.941 C 11.216 21.981 12.784 21.981 13.585 20.941 L 16.449 17.22 C 17.462 15.905 16.524 14 14.865 14 Z" />
    </svg>
  );
}
