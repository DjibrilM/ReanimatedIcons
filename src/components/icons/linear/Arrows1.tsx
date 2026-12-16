import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ArrowUp (`Arrows1`)
 *
 * - Category: `Arrows`
 * - Animation preset: `swap-vertical`
 */
export function Arrows1({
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
      <path d="M 7 6 L 7 19 V 20 M 3 16 L 4.398 17.763 C 5.513 19.169 6.07 19.872 6.749 19.98 C 6.833 19.993 6.916 20 7 20 M 11 16 L 9.602 17.763 C 8.487 19.169 7.93 19.872 7.251 19.98 C 7.167 19.993 7.084 20 7 20 M 17 19 L 17 6 V 5 M 13 9 L 14.398 7.237 C 15.513 5.831 16.07 5.128 16.749 5.02 C 16.833 5.007 16.916 5 17 5 M 21 9 L 19.602 7.237 C 18.487 5.831 17.93 5.128 17.251 5.02 C 17.167 5.007 17.084 5 17 5" />
    </svg>
  );
}
