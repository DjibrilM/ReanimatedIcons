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
      <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 17.937 17.937 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z M 15.187 8.813 C 15.48 9.106 15.48 9.581 15.187 9.873 L 9.53 15.53 C 9.237 15.823 8.763 15.823 8.47 15.53 C 8.177 15.237 8.177 14.763 8.47 14.47 L 14.126 8.813 C 14.419 8.52 14.894 8.52 15.187 8.813 Z M 9 10 C 8.448 10 8 9.552 8 9 C 8 8.448 8.448 8 9 8 C 9.552 8 10 8.448 10 9 C 10 9.552 9.552 10 9 10 Z M 15 16 C 14.448 16 14 15.552 14 15 C 14 14.448 14.448 14 15 14 C 15.552 14 16 14.448 16 15 C 16 15.552 15.552 16 15 16 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
