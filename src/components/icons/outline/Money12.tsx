import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Money12`
 *
 * - Category: `Money`
 * - Animation preset: `percent-write`
 */
export function Money12({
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
      <path d="M 15.187 9.873 C 15.48 9.581 15.48 9.106 15.187 8.813 C 14.894 8.52 14.419 8.52 14.126 8.813 L 8.47 14.47 C 8.177 14.763 8.177 15.237 8.47 15.53 C 8.763 15.823 9.237 15.823 9.53 15.53 L 15.187 9.873 Z" />
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 8 9 C 8 9.552 8.448 10 9 10 C 9.552 10 10 9.552 10 9 C 10 8.448 9.552 8 9 8 C 8.448 8 8 8.448 8 9 Z" />
      <path d="M 14 15 C 14 15.552 14.448 16 15 16 C 15.552 16 16 15.552 16 15 C 16 14.448 15.552 14 15 14 C 14.448 14 14 14.448 14 15 Z" />
    </svg>
  );
}
