import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia13`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export function Multimedia13({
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
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 9 12 C 9 10.214 9 9.321 9.352 8.805 C 9.659 8.355 10.13 8.065 10.65 8.007 C 11.245 7.94 11.97 8.386 13.421 9.279 C 14.872 10.172 15.597 10.618 15.841 11.201 C 16.053 11.71 16.053 12.29 15.841 12.799 C 15.597 13.382 14.872 13.828 13.421 14.721 C 11.97 15.614 11.245 16.06 10.65 15.993 C 10.13 15.935 9.659 15.645 9.352 15.195 C 9 14.679 9 13.786 9 12 Z" />
    </svg>
  );
}
