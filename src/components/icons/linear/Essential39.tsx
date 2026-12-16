import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential39`
 *
 * - Category: `Essential`
 * - Animation preset: `check-draw`
 */
export function Essential39({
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
      <path d="M 17 9 L 13.631 12.763 C 12.296 14.254 11.628 15 10.75 15 C 9.872 15 9.204 14.254 7.869 12.763 L 7 11.792 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
