import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential68`
 *
 * - Category: `Essential`
 * - Animation preset: `swap-horizontal`
 */
export function Essential68({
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
      <path d="M 13.633 14.522 L 14.582 10.98 C 15.106 9.024 13.945 7.014 11.989 6.489 C 10.033 5.965 8.022 7.126 7.498 9.082 L 5.126 17.936 C 4.602 19.893 5.763 21.903 7.719 22.427 C 8.617 22.668 9.527 22.553 10.299 22.17 C 10.772 21.934 11.194 21.597 11.53 21.179 M 11.04 10.031 L 10.091 13.573 C 9.567 15.529 10.728 17.54 12.684 18.064 C 14.64 18.588 16.65 17.427 17.175 15.471 L 19.547 6.617 C 20.071 4.661 18.91 2.65 16.954 2.126 C 16.056 1.885 15.146 2 14.374 2.384 C 13.901 2.619 13.479 2.956 13.143 3.374" />
    </svg>
  );
}
