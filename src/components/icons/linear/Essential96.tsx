import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential96`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential96({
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
      <path d="M 4 13.397 C 4 10.53 6.909 6.25 9.219 3.305 C 10.424 1.768 11.027 1 12 1 C 12.973 1 13.576 1.768 14.781 3.305 C 17.091 6.25 20 10.53 20 13.397 C 20 18.151 16.418 22.005 12 22.005 C 7.582 22.005 4 18.151 4 13.397 Z" />
    </svg>
  );
}
