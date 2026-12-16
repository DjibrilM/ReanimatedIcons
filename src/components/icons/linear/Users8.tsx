import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users8`
 *
 * - Category: `Users`
 * - Animation preset: `user-check`
 */
export function Users8({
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
      <path d="M 13 14 H 7 C 4.791 14 3 15.791 3 18 C 3 20.209 4.791 22 7 22 H 13 M 22 14 L 18.631 17.763 C 17.296 19.254 16.628 20 15.75 20 C 14.872 20 14.204 19.254 12.869 17.763 L 12 16.792 M 14 7 C 14 9.209 12.209 11 10 11 C 7.791 11 6 9.209 6 7 C 6 4.791 7.791 3 10 3 C 12.209 3 14 4.791 14 7 Z" />
    </svg>
  );
}
