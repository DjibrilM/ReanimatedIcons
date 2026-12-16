import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport14`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `head-shake`
 */
export function LikeSupport14({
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
      <path d="M 10 9 C 10 9.552 9.552 10 9 10 C 8.448 10 8 9.552 8 9 C 8 8.448 8.448 8 9 8 C 9.552 8 10 8.448 10 9 Z" />
      <path d="M 16 9 C 16 9.552 15.552 10 15 10 C 14.448 10 14 9.552 14 9 C 14 8.448 14.448 8 15 8 C 15.552 8 16 8.448 16 9 Z" />
      <path d="M 8 15.25 C 7.586 15.25 7.25 15.586 7.25 16 C 7.25 16.414 7.586 16.75 8 16.75 H 16 C 16.414 16.75 16.75 16.414 16.75 16 C 16.75 15.586 16.414 15.25 16 15.25 H 8 Z" />
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
