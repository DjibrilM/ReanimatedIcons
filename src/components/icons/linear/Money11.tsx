import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Money11`
 *
 * - Category: `Money`
 * - Animation preset: `dollar-write`
 */
export function Money11({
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
      <path d="M 12 19 L 12 18.049 M 12 5 V 5.951 M 15.087 8.077 L 14.712 7.426 C 14.138 6.432 13.073 5.897 12 5.951 M 8.913 15.923 L 9.288 16.574 C 9.863 17.568 10.927 18.103 12 18.049 M 12 5.951 C 11.547 5.974 11.092 6.101 10.672 6.344 C 8.501 7.597 8.777 10.815 11.13 11.68 L 12 12 M 12 5.951 L 12 12 M 12 12 L 12.87 12.32 C 15.223 13.185 15.499 16.403 13.328 17.656 C 12.908 17.899 12.453 18.026 12 18.049 M 12 12 L 12 18.049 M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
