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
      <path d="M 13 16 C 13 16.552 12.552 17 12 17 C 11.448 17 11 16.552 11 16 C 11 15.448 11.448 15 12 15 C 12.552 15 13 15.448 13 16 Z" />
      <path d="M 12.75 7 C 12.75 6.586 12.414 6.25 12 6.25 C 11.586 6.25 11.25 6.586 11.25 7 V 13 C 11.25 13.414 11.586 13.75 12 13.75 C 12.414 13.75 12.75 13.414 12.75 13 V 7 Z" />
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
