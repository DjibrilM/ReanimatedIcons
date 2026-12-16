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
      <path d="M 12 22 C 17.523 22 22 17.523 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 Z M 14.652 10.652 C 14.945 10.359 14.945 9.884 14.652 9.591 C 14.359 9.298 13.884 9.298 13.591 9.591 L 12 11.182 L 10.409 9.591 C 10.116 9.298 9.641 9.298 9.348 9.591 C 9.055 9.884 9.055 10.359 9.348 10.652 L 10.939 12.243 L 9.348 13.834 C 9.055 14.127 9.055 14.601 9.348 14.894 C 9.641 15.187 10.116 15.187 10.409 14.894 L 12 13.303 L 13.591 14.894 C 13.884 15.187 14.359 15.187 14.652 14.894 C 14.945 14.601 14.945 14.127 14.652 13.834 L 13.061 12.243 L 14.652 10.652 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
