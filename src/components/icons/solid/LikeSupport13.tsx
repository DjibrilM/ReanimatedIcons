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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 9.272 15.638 C 8.495 16.166 7.935 16.826 7.666 17.345 C 7.475 17.713 7.022 17.856 6.655 17.666 C 6.287 17.475 6.144 17.022 6.334 16.655 C 6.732 15.888 7.472 15.048 8.428 14.398 C 9.391 13.743 10.619 13.25 12 13.25 C 13.381 13.25 14.609 13.743 15.572 14.398 C 16.528 15.048 17.268 15.888 17.666 16.655 C 17.856 17.022 17.713 17.475 17.345 17.666 C 16.978 17.856 16.525 17.713 16.334 17.345 C 16.065 16.826 15.505 16.166 14.728 15.638 C 13.958 15.114 13.019 14.75 12 14.75 C 10.981 14.75 10.042 15.114 9.272 15.638 Z M 9 9 C 9.552 9 10 8.552 10 8 C 10 7.448 9.552 7 9 7 C 8.448 7 8 7.448 8 8 C 8 8.552 8.448 9 9 9 Z M 15 9 C 15.552 9 16 8.552 16 8 C 16 7.448 15.552 7 15 7 C 14.448 7 14 7.448 14 8 C 14 8.552 14.448 9 15 9 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
