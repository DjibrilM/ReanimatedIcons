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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 3 11.5 C 2.931 12.274 3 12.763 3 14.143 C 3 16.584 3 17.804 3.381 18.766 C 3.888 20.05 4.861 21.07 6.087 21.601 C 7.005 22 8.17 22 10.5 22 H 12 M 12 7 L 12 21 L 12 22 M 12 7 H 14 C 15.105 7 16 6.105 16 5 C 16 3.895 15.105 3 14 3 C 12.895 3 12 3.895 12 5 M 12 7 V 5 M 12 7 H 10 C 8.895 7 8 6.105 8 5 C 8 3.895 8.895 3 10 3 C 11.105 3 12 3.895 12 5 M 12 7 H 4.5 C 3.119 7 2 8.119 2 9.5 C 2 10.337 2.411 11.078 3.042 11.531 C 3.453 11.826 3.956 12 4.5 12 H 12 H 19.5 C 20.034 12 20.529 11.832 20.935 11.547 M 12 7 H 19.5 C 20.881 7 22 8.119 22 9.5 C 22 10.347 21.579 11.095 20.935 11.547 M 12 22 H 13.5 C 15.83 22 16.995 22 17.913 21.601 C 19.139 21.07 20.112 20.05 20.619 18.766 C 21 17.804 21 16.584 21 14.143 C 21 12.792 21 12.294 20.935 11.547" />
    </svg>
  );
}
