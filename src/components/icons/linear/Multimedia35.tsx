import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia35`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export function Multimedia35({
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
      <path d="M 14.5 18.844 C 14.5 20.035 13.493 21 12.25 21 C 11.007 21 10 20.035 10 18.844 C 10 17.653 11.007 16.687 12.25 16.687 C 13.493 16.687 14.5 17.653 14.5 18.844 Z M 14.5 18.844 V 12.375 M 22 16.687 C 22 17.878 20.993 18.844 19.75 18.844 C 18.507 18.844 17.5 17.878 17.5 16.687 C 17.5 15.497 18.507 14.531 19.75 14.531 C 20.993 14.531 22 15.497 22 16.687 Z M 22 16.687 V 10.219 M 14.5 12.375 L 22 10.219 M 14.5 12.375 V 9.865 C 14.5 9.224 14.944 8.66 15.588 8.483 L 17.125 8.062 L 20.566 7.048 C 21.279 6.838 22 7.348 22 8.062 V 10.219 M 18 3 H 2 M 10 9 H 2 M 8 15 H 2 M 6 21 H 2" />
    </svg>
  );
}
