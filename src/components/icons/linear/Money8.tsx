import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Money8`
 *
 * - Category: `Money`
 * - Animation preset: `card-swipe`
 */
export function Money8({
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
      <path d="M 17 17 H 13 M 3.011 10 C 3.041 8.461 3.149 7.508 3.545 6.73 C 4.024 5.789 4.789 5.024 5.73 4.545 C 6.8 4 8.2 4 11 4 H 13 C 15.8 4 17.2 4 18.27 4.545 C 19.211 5.024 19.976 5.789 20.455 6.73 C 20.851 7.508 20.959 8.461 20.989 10 C 21 10.577 21 11.236 21 12 C 21 14.8 21 16.2 20.455 17.27 C 19.976 18.211 19.211 18.976 18.27 19.455 C 17.2 20 15.8 20 13 20 H 11 C 8.2 20 6.8 20 5.73 19.455 C 4.789 18.976 4.024 18.211 3.545 17.27 C 3 16.2 3 14.8 3 12 C 3 11.236 3 10.577 3.011 10 Z M 20.989 10 H 3.011" />
    </svg>
  );
}
