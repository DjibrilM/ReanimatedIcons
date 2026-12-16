import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows15`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export function Arrows15({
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
      <path d="M 16 12 H 8.8 H 8 M 11.2 16 L 9.79 14.602 C 8.665 13.487 8.103 12.93 8.016 12.251 C 8.005 12.167 8 12.084 8 12 M 11.2 8 L 9.79 9.398 C 8.665 10.513 8.103 11.07 8.016 11.749 C 8.005 11.833 8 11.916 8 12 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
