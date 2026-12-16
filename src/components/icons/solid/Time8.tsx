import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Time8`
 *
 * - Category: `Time`
 * - Animation preset: `alarm-clock`
 */
export function Time8({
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
      <path d="M 5.969 1.836 C 6.292 1.577 6.344 1.105 6.086 0.782 C 5.827 0.458 5.355 0.406 5.032 0.664 L 2.532 2.664 C 2.208 2.923 2.156 3.395 2.414 3.719 C 2.673 4.042 3.145 4.094 3.469 3.836 L 5.969 1.836 Z" />
      <path d="M 18.969 0.664 C 18.645 0.406 18.173 0.458 17.914 0.782 C 17.656 1.105 17.708 1.577 18.032 1.836 L 20.532 3.836 C 20.855 4.094 21.327 4.042 21.586 3.719 C 21.844 3.395 21.792 2.923 21.469 2.664 L 18.969 0.664 Z" />
      <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 L 11.25 11.189 L 10.53 10.47 C 10.237 10.177 9.763 10.177 9.47 10.47 C 9.177 10.763 9.177 11.237 9.47 11.53 L 10.97 13.03 C 11.627 13.687 12.75 13.222 12.75 12.293 L 12.75 8 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
