import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security24`
 *
 * - Category: `Security`
 * - Animation preset: `dots-wave`
 */
export function Security24({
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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 3 15 L 3 16 C 3 18.761 5.239 21 8 21 H 9 M 9 3 H 8 C 5.239 3 3 5.239 3 8 V 9 M 21 9 V 8 C 21 5.239 18.761 3 16 3 L 15 3 M 15 21 H 16 C 18.761 21 21 18.761 21 16 V 15 M 8 10 C 7.057 10 6.586 10 6.293 9.707 C 6 9.414 6 8.943 6 8 C 6 7.057 6 6.586 6.293 6.293 C 6.586 6 7.057 6 8 6 C 8.943 6 9.414 6 9.707 6.293 C 10 6.586 10 7.057 10 8 C 10 8.943 10 9.414 9.707 9.707 C 9.414 10 8.943 10 8 10 Z M 16 10 C 15.057 10 14.586 10 14.293 9.707 C 14 9.414 14 8.943 14 8 C 14 7.057 14 6.586 14.293 6.293 C 14.586 6 15.057 6 16 6 C 16.943 6 17.414 6 17.707 6.293 C 18 6.586 18 7.057 18 8 C 18 8.943 18 9.414 17.707 9.707 C 17.414 10 16.943 10 16 10 Z M 16 18 C 15.057 18 14.586 18 14.293 17.707 C 14 17.414 14 16.943 14 16 C 14 15.057 14 14.586 14.293 14.293 C 14.586 14 15.057 14 16 14 C 16.943 14 17.414 14 17.707 14.293 C 18 14.586 18 15.057 18 16 C 18 16.943 18 17.414 17.707 17.707 C 17.414 18 16.943 18 16 18 Z" />
    </svg>
  );
}
