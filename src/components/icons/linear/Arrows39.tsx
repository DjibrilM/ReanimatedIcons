import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows39`
 *
 * - Category: `Arrows`
 * - Animation preset: `stroke-draw`
 */
export function Arrows39({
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
      <path d="M 6 19 H 14 C 16.761 19 19 16.761 19 14 C 19 11.239 16.761 9 14 9 H 5 L 4 9 M 7.2 13 L 5.79 11.602 C 4.665 10.487 4.103 9.93 4.016 9.251 C 4.005 9.167 4 9.084 4 9 M 7.2 5 L 5.79 6.398 L 5.79 6.398 C 4.665 7.513 4.103 8.07 4.016 8.749 C 4.005 8.833 4 8.916 4 9" />
    </svg>
  );
}
