import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages30`
 *
 * - Category: `Messages`
 * - Animation preset: `water-fill`
 */
export function Messages30({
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
      <path d="M 8.053 15.858 H 16.053 M 8.053 11.858 H 16.053 M 8.053 7.858 H 16.053 M 19.094 19.071 C 23 15.166 23 8.834 19.094 4.929 C 15.189 1.024 8.858 1.024 4.952 4.929 C 2.584 7.297 0.708 12.027 3.132 15.928 C 3.266 16.144 3.333 16.252 3.366 16.335 C 3.429 16.492 3.447 16.613 3.434 16.781 C 3.428 16.87 3.402 16.97 3.35 17.17 C 3.024 18.427 2.861 19.056 2.953 19.509 C 3.113 20.296 3.728 20.91 4.514 21.07 C 4.967 21.163 5.596 21 6.854 20.674 C 7.054 20.622 7.154 20.596 7.242 20.589 C 7.41 20.576 7.53 20.594 7.687 20.656 C 7.769 20.689 7.878 20.756 8.096 20.891 C 12.005 23.307 16.823 21.343 19.094 19.071 Z" />
    </svg>
  );
}
