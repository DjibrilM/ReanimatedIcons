import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential68`
 *
 * - Category: `Essential`
 * - Animation preset: `swap-horizontal`
 */
export function Essential68({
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
      <path d="M 8 6.25 C 4.824 6.25 2.25 8.824 2.25 12 C 2.25 15.176 4.824 17.75 8 17.75 C 8.414 17.75 8.75 17.414 8.75 17 C 8.75 16.586 8.414 16.25 8 16.25 C 5.653 16.25 3.75 14.347 3.75 12 C 3.75 9.653 5.653 7.75 8 7.75 C 8.414 7.75 8.75 7.414 8.75 7 C 8.75 6.586 8.414 6.25 8 6.25 Z" />
      <path d="M 16 6.25 C 15.586 6.25 15.25 6.586 15.25 7 C 15.25 7.414 15.586 7.75 16 7.75 C 18.347 7.75 20.25 9.653 20.25 12 C 20.25 14.347 18.347 16.25 16 16.25 C 15.586 16.25 15.25 16.586 15.25 17 C 15.25 17.414 15.586 17.75 16 17.75 C 19.176 17.75 21.75 15.176 21.75 12 C 21.75 8.824 19.176 6.25 16 6.25 Z" />
      <path d="M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z" />
    </svg>
  );
}
