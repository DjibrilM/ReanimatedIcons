import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential53`
 *
 * - Category: `Essential`
 * - Animation preset: `dots-wave`
 */
export function Essential53({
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
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 9 12 C 9 12.552 8.552 13 8 13 C 7.448 13 7 12.552 7 12 C 7 11.448 7.448 11 8 11 C 8.552 11 9 11.448 9 12 Z" />
      <path d="M 13 12 C 13 12.552 12.552 13 12 13 C 11.448 13 11 12.552 11 12 C 11 11.448 11.448 11 12 11 C 12.552 11 13 11.448 13 12 Z" />
      <path d="M 17 12 C 17 12.552 16.552 13 16 13 C 15.448 13 15 12.552 15 12 C 15 11.448 15.448 11 16 11 C 16.552 11 17 11.448 17 12 Z" />
    </svg>
  );
}
