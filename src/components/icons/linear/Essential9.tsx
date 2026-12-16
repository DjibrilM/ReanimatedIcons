import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Home (`Essential9`)
 *
 * - Category: `Essential`
 * - Animation preset: `home-door`
 * - Aliases: Home2
 */
export function Essential9({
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
      <path d="M 10 17.82 H 14 M 2.767 15.82 C 1.748 12.685 1.239 11.117 1.656 9.652 C 1.69 9.534 1.728 9.418 1.77 9.303 C 2.293 7.872 3.627 6.903 6.294 4.966 C 8.96 3.028 10.294 2.059 11.817 2.003 C 11.939 1.999 12.061 1.999 12.183 2.003 C 13.706 2.059 15.04 3.028 17.706 4.966 C 20.373 6.903 21.707 7.872 22.23 9.303 C 22.272 9.418 22.31 9.534 22.344 9.652 C 22.761 11.117 22.252 12.685 21.233 15.82 C 20.214 18.955 19.705 20.522 18.506 21.462 C 18.41 21.538 18.311 21.61 18.209 21.678 C 16.945 22.528 15.296 22.528 12 22.528 C 8.704 22.528 7.055 22.528 5.791 21.678 C 5.689 21.61 5.59 21.538 5.494 21.462 C 4.295 20.522 3.786 18.955 2.767 15.82 Z" />
    </svg>
  );
}
