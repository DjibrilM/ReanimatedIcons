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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 7.885 16.384 C 8.832 17.636 10.299 19 12 19 C 13.701 19 15.168 17.636 16.115 16.384 C 16.568 15.786 16.105 15 15.355 15 H 8.645 C 7.895 15 7.432 15.786 7.885 16.384 Z M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 15.9 7.255 C 16.319 7.019 16.994 6.796 17.578 7.325 C 18.963 8.58 16.588 11 15.5 11 C 14.412 11 12.037 8.58 13.422 7.325 C 14.006 6.796 14.681 7.019 15.1 7.255 C 15.336 7.388 15.664 7.388 15.9 7.255 Z M 8.9 7.255 C 9.319 7.019 9.994 6.796 10.578 7.325 C 11.963 8.58 9.588 11 8.5 11 C 7.412 11 5.037 8.58 6.422 7.325 C 7.006 6.796 7.681 7.019 8.1 7.255 C 8.336 7.388 8.664 7.388 8.9 7.255 Z" />
    </svg>
  );
}
