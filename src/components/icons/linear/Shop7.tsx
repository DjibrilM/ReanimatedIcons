import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Shop7`
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 */
export function Shop7({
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
      <path d="M 17 7 H 7 M 17 7 H 18.309 C 20.394 7 21.437 7 22.034 7.666 C 22.63 8.332 22.515 9.369 22.284 11.442 L 21.988 14.104 C 21.518 18.336 21.283 20.451 19.859 21.726 C 18.436 23 16.29 23 12 23 C 7.71 23 5.564 23 4.141 21.726 C 2.717 20.451 2.482 18.336 2.012 14.104 L 1.716 11.442 C 1.485 9.369 1.37 8.332 1.967 7.666 C 2.563 7 3.606 7 5.691 7 H 7 M 17 7 C 17 4.239 14.761 2 12 2 C 9.307 2 7.111 4.129 7.004 6.796 C 7.001 6.864 7 6.932 7 7" />
      <path d="M 18 11 C 18 11.552 17.552 12 17 12 C 16.448 12 16 11.552 16 11 C 16 10.448 16.448 10 17 10 C 17.552 10 18 10.448 18 11 Z" />
      <path d="M 8 11 C 8 11.552 7.552 12 7 12 C 6.448 12 6 11.552 6 11 C 6 10.448 6.448 10 7 10 C 7.552 10 8 10.448 8 11 Z" />
    </svg>
  );
}
