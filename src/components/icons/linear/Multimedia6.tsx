import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * VolumeMute (`Multimedia6`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `gear-spin`
 */
export function Multimedia6({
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
      <path d="M 11.812 2 H 12.196 C 16.715 2 20.588 5.232 21.396 9.678 C 21.688 11.285 20.285 12.688 18.678 12.396 L 16.5 12 C 13.84 11.516 11.516 13.84 12 16.5 L 12.396 18.678 C 12.688 20.285 11.285 21.688 9.678 21.396 C 5.232 20.588 2 16.715 2 12.196 V 11.812 C 2 6.393 6.393 2 11.812 2 Z" />
      <path d="M 14 8 C 14 8.552 13.552 9 13 9 C 12.448 9 12 8.552 12 8 C 12 7.448 12.448 7 13 7 C 13.552 7 14 7.448 14 8 Z" />
      <path d="M 10 7 C 10 7.552 9.552 8 9 8 C 8.448 8 8 7.552 8 7 C 8 6.448 8.448 6 9 6 C 9.552 6 10 6.448 10 7 Z" />
      <path d="M 8 10 C 8 10.552 7.552 11 7 11 C 6.448 11 6 10.552 6 10 C 6 9.448 6.448 9 7 9 C 7.552 9 8 9.448 8 10 Z" />
      <path d="M 9 14 C 9 14.552 8.552 15 8 15 C 7.448 15 7 14.552 7 14 C 7 13.448 7.448 13 8 13 C 8.552 13 9 13.448 9 14 Z" />
    </svg>
  );
}
