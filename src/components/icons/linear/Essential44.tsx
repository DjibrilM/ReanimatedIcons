import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential44`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export function Essential44({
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
      <path d="M 12 11 V 17 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
      <path d="M 13 8 C 13 8.552 12.552 9 12 9 C 11.448 9 11 8.552 11 8 C 11 7.448 11.448 7 12 7 C 12.552 7 13 7.448 13 8 Z" />
    </svg>
  );
}
