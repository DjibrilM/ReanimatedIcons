import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages33`
 *
 * - Category: `Messages`
 * - Animation preset: `envelope`
 */
export function Messages33({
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
      <path d="M 21.379 5.621 C 21.283 5.422 21.173 5.237 21.045 5.061 C 20.737 4.637 20.363 4.263 19.939 3.955 C 18.625 3 16.75 3 13 3 H 11 C 7.25 3 5.375 3 4.061 3.955 C 3.637 4.263 3.263 4.637 2.955 5.061 C 2.822 5.245 2.707 5.439 2.608 5.648 C 2 6.936 2 8.774 2 12 C 2 15.75 2 17.625 2.955 18.939 C 3.263 19.363 3.637 19.737 4.061 20.045 C 5.375 21 7.25 21 11 21 H 13 C 16.75 21 18.625 21 19.939 20.045 C 20.363 19.737 20.737 19.363 21.045 18.939 C 22 17.625 22 15.75 22 12 C 22 8.751 22 6.91 21.379 5.621 Z M 2.608 5.648 L 3 6 L 4.929 7.929 C 8.262 11.262 9.929 12.929 12 12.929 C 14.071 12.929 15.738 11.262 19.071 7.929 L 21 6 L 21.379 5.621" />
    </svg>
  );
}
