import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Money10`
 *
 * - Category: `Money`
 * - Animation preset: `dollar-write`
 */
export function Money10({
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
      <path d="M 12 19 V 18.049 M 12 5 V 5.951 M 15.087 8.077 L 14.712 7.426 C 14.138 6.432 13.073 5.897 12 5.951 M 8.913 15.923 L 9.289 16.574 C 9.863 17.568 10.927 18.103 12 18.049 M 12 12 V 18.049 M 12 12 L 11.13 11.68 C 8.777 10.815 8.501 7.597 10.672 6.344 C 11.092 6.101 11.547 5.974 12 5.951 M 12 12 L 12.87 12.32 C 15.223 13.185 15.499 16.403 13.328 17.656 C 12.908 17.899 12.453 18.026 12 18.049 M 12 12 L 12 5.951 M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" />
    </svg>
  );
}
