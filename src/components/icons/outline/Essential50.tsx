import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential50`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-spin-pop`
 */
export function Essential50({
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
      <path d="M 14.652 10.652 C 14.945 10.359 14.945 9.884 14.652 9.591 C 14.359 9.298 13.884 9.298 13.591 9.591 L 12 11.182 L 10.409 9.591 C 10.116 9.298 9.641 9.298 9.348 9.591 C 9.055 9.884 9.055 10.359 9.348 10.652 L 10.939 12.243 L 9.348 13.834 C 9.055 14.127 9.055 14.601 9.348 14.894 C 9.641 15.187 10.116 15.187 10.409 14.894 L 12 13.303 L 13.591 14.894 C 13.884 15.187 14.359 15.187 14.652 14.894 C 14.945 14.601 14.945 14.127 14.652 13.834 L 13.061 12.243 L 14.652 10.652 Z" />
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
