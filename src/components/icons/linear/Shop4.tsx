import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Tag (`Shop4`)
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 */
export function Shop4({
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
      <path d="M 17 7 C 17 6.961 17 6.922 16.999 6.882 C 16.936 4.175 14.722 2 12 2 C 9.299 2 7.098 4.142 7.003 6.821 C 7.001 6.88 7 6.94 7 7 M 17 7 H 7 M 17 7 H 18.309 C 20.394 7 21.437 7 22.034 7.666 C 22.63 8.332 22.515 9.369 22.284 11.442 L 21.988 14.104 C 21.518 18.336 21.283 20.451 19.859 21.726 C 18.436 23 16.29 23 12 23 C 7.71 23 5.564 23 4.141 21.726 C 2.717 20.451 2.482 18.336 2.012 14.104 L 1.716 11.442 C 1.485 9.369 1.37 8.332 1.967 7.666 C 2.563 7 3.606 7 5.691 7 H 7 M 6 11 L 6.6 11.6 C 9.582 14.582 14.418 14.582 17.4 11.6 L 18 11" />
    </svg>
  );
}
