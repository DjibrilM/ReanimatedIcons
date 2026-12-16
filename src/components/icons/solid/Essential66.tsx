import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential66`
 *
 * - Category: `Essential`
 * - Animation preset: `gift-unwrap`
 */
export function Essential66({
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
      <path d="M 4.5 7 C 3.119 7 2 8.119 2 9.5 C 2 10.181 2.273 10.799 2.715 11.25 H 21.285 C 21.727 10.799 22 10.181 22 9.5 C 22 8.119 20.881 7 19.5 7 H 12 H 4.5 Z" />
      <path d="M 12 5 C 12 3.895 12.895 3 14 3 C 15.105 3 16 3.895 16 5 C 16 6.105 15.105 7 14 7 H 12 V 5 Z" />
      <path d="M 12 5 C 12 3.895 11.105 3 10 3 C 8.895 3 8 3.895 8 5 C 8 6.105 8.895 7 10 7 H 12 V 5 Z" />
      <path d="M 11.25 12.75 H 2.978 L 2.981 12.871 C 2.99 13.207 3 13.608 3 14.143 C 3 16.584 3 17.804 3.381 18.766 C 3.888 20.05 4.861 21.07 6.087 21.601 C 7.005 22 8.17 22 10.5 22 H 11.25 V 12.75 Z" />
      <path d="M 12.75 22 H 13.5 C 15.83 22 16.995 22 17.913 21.601 C 19.139 21.07 20.112 20.05 20.619 18.766 C 21 17.804 21 16.584 21 14.143 C 21 13.542 21 13.11 20.994 12.75 H 12.75 V 22 Z" />
    </svg>
  );
}
