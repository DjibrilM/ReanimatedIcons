import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential39`
 *
 * - Category: `Essential`
 * - Animation preset: `check-draw`
 */
export function Essential39({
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
      <path d="M 12 22 C 17.523 22 22 17.523 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 Z M 17.559 9.5 C 17.835 9.192 17.809 8.718 17.5 8.441 C 17.192 8.165 16.718 8.191 16.441 8.5 L 13.072 12.263 C 12.389 13.025 11.93 13.536 11.537 13.867 C 11.162 14.181 10.942 14.25 10.75 14.25 C 10.558 14.25 10.338 14.181 9.963 13.867 C 9.57 13.536 9.111 13.025 8.428 12.263 L 7.559 11.292 C 7.282 10.983 6.808 10.957 6.5 11.234 C 6.191 11.51 6.165 11.984 6.441 12.293 L 7.348 13.305 C 7.983 14.015 8.514 14.608 8.998 15.015 C 9.511 15.446 10.064 15.75 10.75 15.75 C 11.436 15.75 11.989 15.446 12.502 15.015 C 12.986 14.608 13.517 14.015 14.152 13.305 L 17.559 9.5 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
