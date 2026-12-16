import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential69`
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 */
export function Essential69({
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
      <path d="M 8 15 H 16 M 16 9 L 20 9 M 9 20 H 15 C 17.8 20 19.2 20 20.27 19.455 C 21.211 18.976 21.976 18.211 22.455 17.27 C 23 16.2 23 14.8 23 12 C 23 9.2 23 7.8 22.455 6.73 C 21.976 5.789 21.211 5.024 20.27 4.545 C 19.2 4 17.8 4 15 4 H 9 C 6.2 4 4.8 4 3.73 4.545 C 2.789 5.024 2.024 5.789 1.545 6.73 C 1 7.8 1 9.2 1 12 C 1 14.8 1 16.2 1.545 17.27 C 2.024 18.211 2.789 18.976 3.73 19.455 C 4.8 20 6.2 20 9 20 Z" />
      <path d="M 6 15 C 6 15.552 5.552 16 5 16 C 4.448 16 4 15.552 4 15 C 4 14.448 4.448 14 5 14 C 5.552 14 6 14.448 6 15 Z" />
      <path d="M 20 15 C 20 15.552 19.552 16 19 16 C 18.448 16 18 15.552 18 15 C 18 14.448 18.448 14 19 14 C 19.552 14 20 14.448 20 15 Z" />
      <path d="M 10 9 C 10 9.552 9.552 10 9 10 C 8.448 10 8 9.552 8 9 C 8 8.448 8.448 8 9 8 C 9.552 8 10 8.448 10 9 Z" />
      <path d="M 14 9 C 14 9.552 13.552 10 13 10 C 12.448 10 12 9.552 12 9 C 12 8.448 12.448 8 13 8 C 13.552 8 14 8.448 14 9 Z" />
      <path d="M 6 9 C 6 9.552 5.552 10 5 10 C 4.448 10 4 9.552 4 9 C 4 8.448 4.448 8 5 8 C 5.552 8 6 8.448 6 9 Z" />
    </svg>
  );
}
