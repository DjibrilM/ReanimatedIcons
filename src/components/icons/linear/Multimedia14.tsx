import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia14`
 *
 * - Category: `Multimedia`
 * - Animation preset: `play-press`
 */
export function Multimedia14({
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
      <path d="M 9 12 C 9 10.214 9 9.321 9.352 8.805 C 9.659 8.355 10.13 8.065 10.65 8.007 C 11.245 7.94 11.97 8.386 13.421 9.279 C 14.872 10.172 15.597 10.618 15.841 11.201 C 16.053 11.71 16.053 12.29 15.841 12.799 C 15.597 13.382 14.872 13.828 13.421 14.721 C 11.97 15.614 11.245 16.06 10.65 15.993 C 10.13 15.935 9.659 15.645 9.352 15.195 C 9 14.679 9 13.786 9 12 Z M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
