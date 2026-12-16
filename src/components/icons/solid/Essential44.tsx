import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential44`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export function Essential44({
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
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 12 10.25 C 12.414 10.25 12.75 10.586 12.75 11 V 17 C 12.75 17.414 12.414 17.75 12 17.75 C 11.586 17.75 11.25 17.414 11.25 17 V 11 C 11.25 10.586 11.586 10.25 12 10.25 Z M 12 9 C 12.552 9 13 8.552 13 8 C 13 7.448 12.552 7 12 7 C 11.448 7 11 7.448 11 8 C 11 8.552 11.448 9 12 9 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
