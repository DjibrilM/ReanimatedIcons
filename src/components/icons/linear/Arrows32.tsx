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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 3 12 L 14 12 M 14 9.136 V 14.865 C 14 16.524 15.905 17.462 17.22 16.45 L 20.941 13.585 C 21.981 12.784 21.981 11.216 20.941 10.415 L 17.22 7.551 C 15.905 6.538 14 7.476 14 9.136 Z" />
    </svg>
  );
}
