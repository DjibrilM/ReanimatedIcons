import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport14`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `head-shake`
 */
export function LikeSupport14({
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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 7.25 16 C 7.25 15.586 7.586 15.25 8 15.25 H 16 C 16.414 15.25 16.75 15.586 16.75 16 C 16.75 16.414 16.414 16.75 16 16.75 H 8 C 7.586 16.75 7.25 16.414 7.25 16 Z M 9 10 C 9.552 10 10 9.552 10 9 C 10 8.448 9.552 8 9 8 C 8.448 8 8 8.448 8 9 C 8 9.552 8.448 10 9 10 Z M 15 10 C 15.552 10 16 9.552 16 9 C 16 8.448 15.552 8 15 8 C 14.448 8 14 8.448 14 9 C 14 9.552 14.448 10 15 10 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
