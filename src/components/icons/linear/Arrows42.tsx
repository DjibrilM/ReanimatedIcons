import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows42`
 *
 * - Category: `Arrows`
 * - Animation preset: `swap-vertical`
 */
export function Arrows42({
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
      <path d="M 8 5 L 8 18.749 C 8 18.887 7.887 19.002 7.749 18.984 C 7.07 18.897 6.512 18.335 5.398 17.21 L 4 15.8 M 20 8 L 18.602 6.589 C 17.487 5.464 16.93 4.902 16.251 4.815 C 16.234 4.813 16.217 4.811 16.2 4.81 C 16.09 4.799 16 4.889 16 5 V 19" />
    </svg>
  );
}
