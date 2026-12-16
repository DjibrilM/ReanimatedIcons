import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages35`
 *
 * - Category: `Messages`
 * - Animation preset: `envelope`
 */
export function Messages35({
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
      <path d="M 17 9.974 C 14.945 11.944 13.592 12.929 12 12.929 C 9.929 12.929 8.262 11.262 4.929 7.929 L 3 6 L 2.621 5.621 M 15 3.007 C 14.399 3 13.735 3 13 3 H 11 C 7.25 3 5.375 3 4.061 3.955 C 3.637 4.263 3.263 4.637 2.955 5.061 C 2.827 5.237 2.717 5.422 2.621 5.621 C 2 6.91 2 8.751 2 12 C 2 15.75 2 17.625 2.955 18.939 C 3.263 19.363 3.637 19.737 4.061 20.045 C 5.375 21 7.25 21 11 21 H 13 C 16.75 21 18.625 21 19.939 20.045 C 20.363 19.737 20.737 19.363 21.045 18.939 C 22 17.625 22 15.75 22 12 C 22 11.254 22 10.582 21.992 9.974 M 22 5 C 22 6.105 21.105 7 20 7 C 18.895 7 18 6.105 18 5 C 18 3.895 18.895 3 20 3 C 21.105 3 22 3.895 22 5 Z" />
    </svg>
  );
}
