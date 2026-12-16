import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows13`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export function Arrows13({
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
      <path d="M 12 8 V 15.2 V 16 M 8 12.8 L 9.398 14.21 C 10.513 15.335 11.07 15.897 11.749 15.984 C 11.833 15.995 11.916 16 12 16 C 12.084 16 12.167 15.995 12.251 15.984 C 12.93 15.897 13.487 15.335 14.602 14.21 L 16 12.8 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
