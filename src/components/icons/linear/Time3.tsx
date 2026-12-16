import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Timer (`Time3`)
 *
 * - Category: `Time`
 * - Animation preset: `doc-flip`
 */
export function Time3({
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
      <path d="M 9 14 H 15 M 15 5 V 4.029 M 15 2 V 4.029 M 9 5 V 4.029 M 9 2 V 4.029 M 20.971 16 C 20.061 16 19.602 16.001 19.218 16.062 C 17.078 16.4 15.4 18.078 15.062 20.218 C 15.001 20.602 15 21.061 15 21.971 M 15 21.971 C 16.864 21.907 18.034 21.702 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 20.702 19.034 20.907 17.864 20.971 16 C 21 15.156 21 14.169 21 13 C 21 11.831 21 10.844 20.971 10 C 20.907 8.136 20.702 6.966 20.045 6.061 C 19.737 5.637 19.363 5.263 18.939 4.955 C 18.034 4.298 16.864 4.093 15 4.029 M 9 4.029 C 7.136 4.093 5.966 4.298 5.061 4.955 C 4.637 5.263 4.263 5.637 3.955 6.061 C 3.298 6.966 3.093 8.136 3.029 10 C 3 10.844 3 11.831 3 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 13.169 22 14.156 22 15 21.971 M 3.029 10 H 20.971 M 15 4.029 C 14.156 4 13.169 4 12 4 C 10.831 4 9.844 4 9 4.029" />
    </svg>
  );
}
