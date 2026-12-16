import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages23`
 *
 * - Category: `Messages`
 * - Animation preset: `water-fill`
 */
export function Messages23({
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
      <path d="M 7.858 15.858 H 15.858 M 7.858 11.858 H 15.858 M 7.858 7.858 H 15.858 M 19.071 4.929 C 15.166 1.024 8.834 1.024 4.929 4.929 C 1.024 8.834 1.024 15.166 4.929 19.071 C 7.297 21.439 12.027 23.316 15.928 20.891 C 16.144 20.757 16.252 20.69 16.335 20.657 C 16.492 20.594 16.613 20.576 16.781 20.589 C 16.87 20.596 16.97 20.622 17.17 20.674 C 18.427 21 19.056 21.163 19.509 21.07 C 20.296 20.91 20.91 20.296 21.07 19.509 C 21.163 19.056 21 18.427 20.674 17.17 C 20.622 16.97 20.596 16.87 20.589 16.782 C 20.576 16.613 20.594 16.494 20.656 16.336 C 20.689 16.254 20.756 16.145 20.891 15.928 C 23.307 12.018 21.343 7.201 19.071 4.929 Z" />
    </svg>
  );
}
