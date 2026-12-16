import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ArrowDown (`Arrows2`)
 *
 * - Category: `Arrows`
 * - Animation preset: `swap-vertical`
 */
export function Arrows2({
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
      <path d="M 8.667 7.667 L 8.667 16.333 V 17 M 11.333 14.333 L 10.401 15.508 C 9.658 16.446 9.287 16.914 8.834 16.987 C 8.778 16.995 8.722 17 8.667 17 C 8.611 17 8.555 16.995 8.5 16.987 C 8.047 16.914 7.675 16.446 6.932 15.508 L 6 14.333 M 15.333 16.333 V 7.667 V 7 M 12.667 9.667 L 13.599 8.491 C 14.342 7.554 14.713 7.085 15.166 7.013 C 15.222 7.004 15.278 7 15.333 7 M 18 9.667 L 17.068 8.491 C 16.325 7.554 15.953 7.085 15.501 7.013 C 15.445 7.004 15.389 7 15.333 7 M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
