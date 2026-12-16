import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows14`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export function Arrows14({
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
      <path d="M 12 16 V 8.8 V 8.016 M 8 11.2 L 9.398 9.79 C 10.513 8.665 11.07 8.103 11.749 8.016 C 11.916 7.995 12.084 7.995 12.251 8.016 C 12.93 8.103 13.487 8.665 14.602 9.79 L 16 11.2 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
