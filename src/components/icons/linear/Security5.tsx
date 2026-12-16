import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * EyeSlash (`Security5`)
 *
 * - Category: `Security`
 * - Animation preset: `key-turn`
 */
export function Security5({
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
      <path d="M 11 12 C 11 13.105 10.105 14 9 14 C 7.895 14 7 13.105 7 12 C 7 10.895 7.895 10 9 10 C 10.105 10 11 10.895 11 12 Z M 11 12 L 16.882 12 C 16.954 12 17.02 12.041 17.053 12.106 C 17.334 12.669 17.334 13.331 17.053 13.894 L 17 14 M 14 14 L 14.053 13.894 C 14.334 13.331 14.334 12.669 14.053 12.106 L 14 12 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
