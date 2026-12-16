import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential17`
 *
 * - Category: `Essential`
 * - Animation preset: `loupe-plus-spin`
 */
export function Essential17({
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
      <path d="M 18.828 18.829 L 22.828 22.829 M 8 11 H 14 M 11 14 V 8 M 11 20 C 6.029 20 2 15.971 2 11 C 2 6.029 6.029 2 11 2 C 15.971 2 20 6.029 20 11 C 20 15.971 15.971 20 11 20 Z" />
    </svg>
  );
}
