import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Setting (`Essential7`)
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 * - Aliases: Settings, Gear
 */
export function Essential7({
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
      <path d="M 5.932 5.386 C 7.398 5.754 8.892 4.892 9.306 3.438 C 10.08 0.728 13.92 0.728 14.693 3.438 C 15.108 4.892 16.602 5.754 18.068 5.386 C 20.801 4.701 22.722 8.027 20.762 10.052 C 19.71 11.138 19.71 12.862 20.762 13.948 C 22.722 15.973 20.801 19.299 18.068 18.614 C 16.602 18.246 15.108 19.108 14.693 20.562 C 13.92 23.272 10.08 23.272 9.306 20.562 C 8.892 19.108 7.398 18.246 5.932 18.614 C 3.198 19.299 1.278 15.973 3.238 13.948 C 4.29 12.862 4.29 11.138 3.238 10.052 C 1.278 8.027 3.198 4.701 5.932 5.386 Z M 9 12 C 9 13.657 10.343 15 12 15 C 13.657 15 15 13.657 15 12 C 15 10.343 13.657 9 12 9 C 10.343 9 9 10.343 9 12 Z" />
    </svg>
  );
}
