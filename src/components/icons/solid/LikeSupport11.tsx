import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport11`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `heart-beat`
 */
export function LikeSupport11({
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
      <path d="M 12 22 C 17.523 22 22 17.523 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 Z M 8.9 7.255 C 9.319 7.019 9.994 6.796 10.578 7.325 C 11.963 8.58 9.588 11 8.5 11 C 7.412 11 5.037 8.58 6.422 7.325 C 7.006 6.796 7.681 7.019 8.1 7.255 C 8.336 7.388 8.664 7.388 8.9 7.255 Z M 17.578 7.325 C 16.994 6.796 16.319 7.019 15.9 7.255 C 15.664 7.388 15.336 7.388 15.1 7.255 C 14.681 7.019 14.006 6.796 13.422 7.325 C 12.037 8.58 14.412 11 15.5 11 C 16.588 11 18.963 8.58 17.578 7.325 Z M 12 19 C 10.299 19 8.832 17.636 7.885 16.384 C 7.432 15.786 7.895 15 8.645 15 H 15.355 C 16.105 15 16.568 15.786 16.115 16.384 C 15.168 17.636 13.701 19 12 19 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
