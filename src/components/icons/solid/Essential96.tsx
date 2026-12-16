import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential96`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential96({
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
      <path d="M 12 0.25 C 11.271 0.25 10.705 0.555 10.192 1.021 C 9.722 1.448 9.237 2.067 8.668 2.793 L 8.629 2.842 C 7.463 4.329 6.133 6.169 5.091 8.011 C 4.065 9.824 3.25 11.756 3.25 13.397 C 3.25 18.513 7.117 22.755 12 22.755 C 16.883 22.755 20.75 18.513 20.75 13.397 C 20.75 11.756 19.935 9.824 18.909 8.011 C 17.867 6.169 16.537 4.329 15.371 2.842 L 15.332 2.793 C 14.763 2.067 14.278 1.448 13.808 1.021 C 13.295 0.555 12.729 0.25 12 0.25 Z" />
    </svg>
  );
}
