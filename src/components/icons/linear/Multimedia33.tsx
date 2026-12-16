import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia33`
 *
 * - Category: `Multimedia`
 * - Animation preset: `slash-strike`
 */
export function Multimedia33({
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
      <path d="M 11 5.148 L 11 17.148 M 11 17.148 C 11 18.805 9.657 20.148 8 20.148 C 6.343 20.148 5 18.805 5 17.148 C 5 15.491 6.343 14.148 8 14.148 C 9.657 14.148 11 15.491 11 17.148 Z M 12.374 8.387 L 15.69 10.17 C 16.515 10.613 16.927 10.835 17.256 10.889 C 18.219 11.047 19.156 10.488 19.472 9.564 C 19.58 9.249 19.58 8.781 19.58 7.844 C 19.58 7.473 19.58 7.287 19.551 7.117 C 19.465 6.629 19.203 6.19 18.813 5.885 C 18.676 5.778 18.512 5.691 18.185 5.516 L 14.864 3.741 C 14.04 3.3 13.627 3.08 13.3 3.026 C 12.33 2.868 11.389 3.438 11.079 4.37 C 10.975 4.685 10.979 5.153 10.987 6.088 C 10.99 6.452 10.991 6.634 11.022 6.802 C 11.109 7.286 11.371 7.721 11.759 8.023 C 11.893 8.128 12.053 8.214 12.374 8.387 Z" />
    </svg>
  );
}
