import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Home1 (`Essential8`)
 *
 * - Category: `Essential`
 * - Animation preset: `home-door`
 */
export function Essential8({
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
      <path d="M 10.39 15.82 C 9.331 15.82 8.473 16.678 8.473 17.736 V 20.485 C 8.473 21.613 7.559 22.528 6.431 22.528 C 5.546 22.528 4.761 21.958 4.488 21.116 L 2.767 15.82 C 1.748 12.685 1.239 11.117 1.656 9.652 C 1.69 9.534 1.728 9.418 1.77 9.303 C 2.293 7.872 3.627 6.903 6.294 4.966 C 8.96 3.028 10.294 2.059 11.817 2.003 C 11.939 1.999 12.061 1.999 12.183 2.003 C 13.706 2.059 15.04 3.028 17.706 4.966 C 20.373 6.903 21.707 7.872 22.23 9.303 C 22.272 9.418 22.31 9.534 22.344 9.652 C 22.761 11.117 22.252 12.685 21.233 15.82 L 19.512 21.116 C 19.239 21.958 18.454 22.528 17.569 22.528 C 16.441 22.528 15.527 21.613 15.527 20.485 V 17.736 C 15.527 16.678 14.669 15.82 13.61 15.82 H 10.39 Z" />
    </svg>
  );
}
