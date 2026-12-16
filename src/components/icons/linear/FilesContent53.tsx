import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent53`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-up`
 */
export function FilesContent53({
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
      <path d="M 20.971 8 C 20.907 6.136 20.702 4.966 20.045 4.061 C 19.737 3.637 19.363 3.263 18.939 2.955 C 18.034 2.298 16.864 2.093 15 2.029 C 14.156 2 13.169 2 12 2 C 8.25 2 6.375 2 5.061 2.955 C 4.637 3.263 4.263 3.637 3.955 4.061 C 3 5.375 3 7.25 3 11 V 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 15.75 22 17.625 22 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 21 18.625 21 16.75 21 13 V 11 C 21 9.831 21 8.844 20.971 8 Z M 15 2.029 C 15 2.939 15.001 3.398 15.062 3.782 C 15.4 5.922 17.078 7.6 19.218 7.938 C 19.602 7.999 20.061 8 20.971 8 M 12 17 V 9.8 V 9 M 16 12.2 L 14.602 10.79 C 13.487 9.665 12.93 9.103 12.251 9.016 C 12.167 9.005 12.084 9 12 9 C 11.916 9 11.833 9.005 11.749 9.016 C 11.07 9.103 10.513 9.665 9.398 10.79 L 8 12.2" />
    </svg>
  );
}
