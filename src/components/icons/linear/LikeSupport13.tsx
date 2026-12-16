import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport13`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `head-shake`
 */
export function LikeSupport13({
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
      <path d="M 7 17 C 7.667 15.714 9.6 14 12 14 C 14.4 14 16.333 15.714 17 17 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
      <path d="M 10 8 C 10 8.552 9.552 9 9 9 C 8.448 9 8 8.552 8 8 C 8 7.448 8.448 7 9 7 C 9.552 7 10 7.448 10 8 Z" />
      <path d="M 16 8 C 16 8.552 15.552 9 15 9 C 14.448 9 14 8.552 14 8 C 14 7.448 14.448 7 15 7 C 15.552 7 16 7.448 16 8 Z" />
    </svg>
  );
}
