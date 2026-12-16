import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential41`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export function Essential41({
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
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 12 6.25 C 12.414 6.25 12.75 6.586 12.75 7 V 13 C 12.75 13.414 12.414 13.75 12 13.75 C 11.586 13.75 11.25 13.414 11.25 13 V 7 C 11.25 6.586 11.586 6.25 12 6.25 Z M 12 17 C 12.552 17 13 16.552 13 16 C 13 15.448 12.552 15 12 15 C 11.448 15 11 15.448 11 16 C 11 16.552 11.448 17 12 17 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
