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
      <path d="M 12.75 9 C 12.75 8.586 12.414 8.25 12 8.25 C 11.586 8.25 11.25 8.586 11.25 9 V 11.25 H 9 C 8.586 11.25 8.25 11.586 8.25 12 C 8.25 12.414 8.586 12.75 9 12.75 H 11.25 V 15 C 11.25 15.414 11.586 15.75 12 15.75 C 12.414 15.75 12.75 15.414 12.75 15 V 12.75 H 15 C 15.414 12.75 15.75 12.414 15.75 12 C 15.75 11.586 15.414 11.25 15 11.25 H 12.75 V 9 Z" />
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
