import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential51`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-spin-pop`
 */
export function Essential51({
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
      <path d="M 12 22 C 17.523 22 22 17.523 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 Z M 12.75 9 C 12.75 8.586 12.414 8.25 12 8.25 C 11.586 8.25 11.25 8.586 11.25 9 V 11.25 H 9 C 8.586 11.25 8.25 11.586 8.25 12 C 8.25 12.414 8.586 12.75 9 12.75 H 11.25 V 15 C 11.25 15.414 11.586 15.75 12 15.75 C 12.414 15.75 12.75 15.414 12.75 15 V 12.75 H 15 C 15.414 12.75 15.75 12.414 15.75 12 C 15.75 11.586 15.414 11.25 15 11.25 H 12.75 V 9 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
