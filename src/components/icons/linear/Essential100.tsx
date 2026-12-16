import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential100`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential100({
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
      <path d="M 5 11 H 7 H 9 M 7 13 V 9 M 2 12 L 3.442 17.048 C 3.772 18.203 4.829 19 6.03 19 C 6.946 19 7.799 18.534 8.295 17.764 L 8.669 17.181 C 10.228 14.757 13.772 14.757 15.331 17.181 L 15.56 17.538 C 16.146 18.449 17.155 19 18.238 19 C 19.823 19 21.166 17.835 21.391 16.266 L 22.224 10.434 C 22.633 7.566 20.408 5 17.51 5 C 16.844 5 16.185 5.14 15.577 5.41 L 15.046 5.646 C 14.049 6.089 13.551 6.311 13.038 6.419 C 12.354 6.565 11.646 6.565 10.962 6.419 C 10.449 6.311 9.95 6.089 8.954 5.646 L 8.423 5.41 C 7.814 5.14 7.156 5 6.49 5 C 3.592 5 1.367 7.566 1.776 10.434 L 2 12 Z" />
      <path d="M 18 9 C 18 9.552 17.552 10 17 10 C 16.448 10 16 9.552 16 9 C 16 8.448 16.448 8 17 8 C 17.552 8 18 8.448 18 9 Z" />
      <path d="M 16 11 C 16 11.552 15.552 12 15 12 C 14.448 12 14 11.552 14 11 C 14 10.448 14.448 10 15 10 C 15.552 10 16 10.448 16 11 Z" />
      <path d="M 20 11 C 20 11.552 19.552 12 19 12 C 18.448 12 18 11.552 18 11 C 18 10.448 18.448 10 19 10 C 19.552 10 20 10.448 20 11 Z" />
      <path d="M 18 13 C 18 13.552 17.552 14 17 14 C 16.448 14 16 13.552 16 13 C 16 12.448 16.448 12 17 12 C 17.552 12 18 12.448 18 13 Z" />
    </svg>
  );
}
