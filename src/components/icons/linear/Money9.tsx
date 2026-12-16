import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Money9`
 *
 * - Category: `Money`
 * - Animation preset: `card-swipe`
 */
export function Money9({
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
      <path d="M 15 17 H 11 M 8 17 H 6 M 21.989 10 C 21.959 8.461 21.851 7.508 21.455 6.73 C 20.976 5.789 20.211 5.024 19.27 4.545 C 18.2 4 16.8 4 14 4 H 10 C 7.2 4 5.8 4 4.73 4.545 C 3.789 5.024 3.024 5.789 2.545 6.73 C 2.149 7.508 2.041 8.461 2.011 10 C 2 10.577 2 11.236 2 12 C 2 14.8 2 16.2 2.545 17.27 C 3.024 18.211 3.789 18.976 4.73 19.455 C 5.8 20 7.2 20 10 20 H 14 C 16.8 20 18.2 20 19.27 19.455 C 20.211 18.976 20.976 18.211 21.455 17.27 C 22 16.2 22 14.8 22 12 C 22 11.236 22 10.577 21.989 10 Z M 2.011 10 H 21.989" />
    </svg>
  );
}
