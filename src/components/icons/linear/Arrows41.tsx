import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows41`
 *
 * - Category: `Arrows`
 * - Animation preset: `swap-horizontal`
 */
export function Arrows41({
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
      <path d="M 19 8 H 5.251 C 5.113 8 4.998 7.887 5.016 7.749 C 5.102 7.07 5.665 6.513 6.79 5.398 L 8.2 4 M 16 20 L 17.411 18.602 C 18.535 17.487 19.098 16.93 19.184 16.251 C 19.187 16.234 19.189 16.217 19.19 16.2 C 19.201 16.09 19.111 16 19 16 H 5" />
    </svg>
  );
}
