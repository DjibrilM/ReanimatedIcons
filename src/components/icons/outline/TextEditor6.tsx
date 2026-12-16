import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `TextEditor6`
 *
 * - Category: `TextEditor`
 * - Animation preset: `menu-morph`
 */
export function TextEditor6({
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
      <path d="M 5 5.25 C 4.586 5.25 4.25 5.586 4.25 6 C 4.25 6.414 4.586 6.75 5 6.75 H 19 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 5 Z" />
      <path d="M 9 9.25 C 8.586 9.25 8.25 9.586 8.25 10 C 8.25 10.414 8.586 10.75 9 10.75 H 15 C 15.414 10.75 15.75 10.414 15.75 10 C 15.75 9.586 15.414 9.25 15 9.25 H 9 Z" />
      <path d="M 5 13.25 C 4.586 13.25 4.25 13.586 4.25 14 C 4.25 14.414 4.586 14.75 5 14.75 H 19 C 19.414 14.75 19.75 14.414 19.75 14 C 19.75 13.586 19.414 13.25 19 13.25 H 5 Z" />
      <path d="M 9 17.25 C 8.586 17.25 8.25 17.586 8.25 18 C 8.25 18.414 8.586 18.75 9 18.75 H 15 C 15.414 18.75 15.75 18.414 15.75 18 C 15.75 17.586 15.414 17.25 15 17.25 H 9 Z" />
    </svg>
  );
}
