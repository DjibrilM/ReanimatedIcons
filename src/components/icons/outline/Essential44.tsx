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
      <path d="M 12.75 11 C 12.75 10.586 12.414 10.25 12 10.25 C 11.586 10.25 11.25 10.586 11.25 11 V 17 C 11.25 17.414 11.586 17.75 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 V 11 Z" />
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 13 8 C 13 8.552 12.552 9 12 9 C 11.448 9 11 8.552 11 8 C 11 7.448 11.448 7 12 7 C 12.552 7 13 7.448 13 8 Z" />
    </svg>
  );
}
