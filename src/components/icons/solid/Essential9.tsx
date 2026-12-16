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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 6.294 4.966 C 3.627 6.903 2.293 7.872 1.77 9.303 C 1.728 9.418 1.69 9.534 1.656 9.652 C 1.239 11.117 1.748 12.685 2.767 15.82 C 3.786 18.955 4.295 20.522 5.494 21.462 C 5.59 21.538 5.689 21.61 5.791 21.678 C 7.055 22.528 8.704 22.528 12 22.528 C 15.296 22.528 16.945 22.528 18.209 21.678 C 18.311 21.61 18.41 21.538 18.506 21.462 C 19.705 20.522 20.214 18.955 21.233 15.82 C 22.252 12.685 22.761 11.117 22.344 9.652 C 22.31 9.534 22.272 9.418 22.23 9.303 C 21.707 7.872 20.373 6.903 17.706 4.966 C 15.04 3.028 13.706 2.059 12.183 2.003 C 12.061 1.999 11.939 1.999 11.817 2.003 C 10.294 2.059 8.96 3.028 6.294 4.966 Z M 10 17.07 C 9.586 17.07 9.25 17.405 9.25 17.82 C 9.25 18.234 9.586 18.57 10 18.57 H 14 C 14.414 18.57 14.75 18.234 14.75 17.82 C 14.75 17.405 14.414 17.07 14 17.07 H 10 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
