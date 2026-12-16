import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport12`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `inner-pop`
 */
export function LikeSupport12({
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
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 6.655 13.334 C 7.022 13.144 7.475 13.287 7.666 13.655 C 7.935 14.174 8.495 14.834 9.272 15.362 C 10.042 15.886 10.981 16.25 12 16.25 C 13.019 16.25 13.958 15.886 14.728 15.362 C 15.505 14.834 16.065 14.174 16.334 13.655 C 16.525 13.287 16.978 13.144 17.345 13.334 C 17.713 13.525 17.856 13.978 17.666 14.345 C 17.268 15.112 16.528 15.952 15.572 16.602 C 14.609 17.257 13.381 17.75 12 17.75 C 10.619 17.75 9.391 17.257 8.428 16.602 C 7.472 15.952 6.732 15.112 6.334 14.345 C 6.144 13.978 6.287 13.525 6.655 13.334 Z M 9 9 C 9.552 9 10 8.552 10 8 C 10 7.448 9.552 7 9 7 C 8.448 7 8 7.448 8 8 C 8 8.552 8.448 9 9 9 Z M 15 9 C 15.552 9 16 8.552 16 8 C 16 7.448 15.552 7 15 7 C 14.448 7 14 7.448 14 8 C 14 8.552 14.448 9 15 9 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
