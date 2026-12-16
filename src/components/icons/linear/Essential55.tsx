import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential55`
 *
 * - Category: `Essential`
 * - Animation preset: `question-tilt`
 */
export function Essential55({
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
      <path d="M 9 9 L 9.335 7.994 C 10.039 5.883 12.824 5.431 14.159 7.211 C 14.941 8.254 14.886 9.702 14.028 10.683 L 13.109 11.733 C 12.394 12.55 12 13.598 12 14.683 V 15 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
      <path d="M 13 18 C 13 18.552 12.552 19 12 19 C 11.448 19 11 18.552 11 18 C 11 17.448 11.448 17 12 17 C 12.552 17 13 17.448 13 18 Z" />
    </svg>
  );
}
