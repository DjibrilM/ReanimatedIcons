import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Home3 (`Essential10`)
 *
 * - Category: `Essential`
 * - Animation preset: `home-door`
 */
export function Essential10({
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
      <path d="M 16 22.406 C 16.915 22.295 17.606 22.083 18.209 21.678 C 18.311 21.61 18.41 21.538 18.506 21.462 C 19.705 20.522 20.214 18.955 21.233 15.82 C 22.252 12.685 22.761 11.117 22.344 9.652 C 22.31 9.534 22.272 9.418 22.23 9.303 C 21.707 7.872 20.373 6.903 17.706 4.966 C 15.04 3.028 13.706 2.059 12.183 2.003 C 12.061 1.999 11.939 1.999 11.817 2.003 C 10.294 2.059 8.96 3.028 6.294 4.966 C 3.627 6.903 2.293 7.872 1.77 9.303 C 1.728 9.418 1.69 9.534 1.656 9.652 C 1.239 11.117 1.748 12.685 2.767 15.82 C 3.786 18.955 4.295 20.522 5.494 21.462 C 5.59 21.538 5.689 21.61 5.791 21.678 C 6.394 22.083 7.085 22.295 8 22.406 C 9.003 22.528 10.276 22.528 12 22.528 C 13.724 22.528 14.997 22.528 16 22.406 Z M 8 22.406 V 22.32 V 18.82 C 8 16.611 9.791 14.82 12 14.82 C 14.209 14.82 16 16.611 16 18.82 V 22.32 V 22.406" />
    </svg>
  );
}
