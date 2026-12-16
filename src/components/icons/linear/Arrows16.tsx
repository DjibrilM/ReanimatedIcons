import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows16`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows16({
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
      <path d="M 8 12 L 15.2 12 H 16 M 12.8 16 L 14.21 14.602 C 15.335 13.487 15.897 12.93 15.984 12.251 C 15.995 12.167 16 12.084 16 12 C 16 11.916 15.995 11.833 15.984 11.749 C 15.897 11.07 15.335 10.513 14.21 9.398 L 12.8 8 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
