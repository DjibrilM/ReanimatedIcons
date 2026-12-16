import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential17`
 *
 * - Category: `Essential`
 * - Animation preset: `loupe-plus-spin`
 */
export function Essential17({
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
      <path d="M 11.75 8 C 11.75 7.586 11.414 7.25 11 7.25 C 10.586 7.25 10.25 7.586 10.25 8 V 10.25 H 8 C 7.586 10.25 7.25 10.586 7.25 11 C 7.25 11.414 7.586 11.75 8 11.75 H 10.25 V 14 C 10.25 14.414 10.586 14.75 11 14.75 C 11.414 14.75 11.75 14.414 11.75 14 V 11.75 H 14 C 14.414 11.75 14.75 11.414 14.75 11 C 14.75 10.586 14.414 10.25 14 10.25 H 11.75 V 8 Z" />
      <path d="M 11 1.25 C 5.615 1.25 1.25 5.615 1.25 11 C 1.25 16.385 5.615 20.75 11 20.75 C 16.385 20.75 20.75 16.385 20.75 11 C 20.75 5.615 16.385 1.25 11 1.25 Z M 2.75 11 C 2.75 6.444 6.444 2.75 11 2.75 C 15.556 2.75 19.25 6.444 19.25 11 C 19.25 15.556 15.556 19.25 11 19.25 C 6.444 19.25 2.75 15.556 2.75 11 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 19.359 18.298 C 19.066 18.005 18.591 18.005 18.298 18.298 C 18.005 18.591 18.005 19.066 18.298 19.359 L 22.298 23.359 C 22.591 23.652 23.066 23.652 23.359 23.359 C 23.652 23.066 23.652 22.591 23.359 22.298 L 19.359 18.298 Z" />
    </svg>
  );
}
