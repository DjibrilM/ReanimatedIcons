import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows40`
 *
 * - Category: `Arrows`
 * - Animation preset: `stroke-draw`
 */
export function Arrows40({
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
      <path d="M 16.414 13 L 17.824 11.602 C 18.949 10.487 19.512 9.93 19.598 9.251 C 19.609 9.167 19.614 9.084 19.614 9 M 16.414 5 L 17.824 6.398 C 18.949 7.513 19.512 8.07 19.598 8.749 C 19.609 8.833 19.614 8.916 19.614 9 M 18 19 H 10 C 7.239 19 5 16.761 5 14 C 5 11.239 7.239 9 10 9 H 19 H 19.614" />
    </svg>
  );
}
