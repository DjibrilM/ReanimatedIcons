import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ItalicText (`TextEditor2`)
 *
 * - Category: `TextEditor`
 * - Animation preset: `inner-pop`
 */
export function TextEditor2({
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
      <path d="M 8.667 12 V 8 C 8.667 7.448 9.114 7 9.667 7 H 13.111 C 13.111 7 15.333 7 15.333 9.5 C 15.333 12 13.111 12 13.111 12 M 8.667 12 V 16 C 8.667 16.552 9.114 17 9.667 17 H 13.111 C 13.111 17 15.333 17 15.333 14.5 C 15.333 12 13.111 12 13.111 12 M 8.667 12 L 13.111 12 M 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 15.75 3 17.625 3 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 21 6.375 21 8.25 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 Z" />
    </svg>
  );
}
