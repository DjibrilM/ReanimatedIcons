import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential16`
 *
 * - Category: `Essential`
 * - Animation preset: `search-lens`
 */
export function Essential16({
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
      <path d="M 1 10 C 1 5.029 5.029 1 10 1 C 14.971 1 19 5.029 19 10 C 19 14.971 14.971 19 10 19 C 5.029 19 1 14.971 1 10 Z M 8.959 3.944 C 9.023 4.353 8.744 4.737 8.335 4.802 C 6.517 5.09 5.09 6.517 4.802 8.335 C 4.737 8.744 4.353 9.023 3.944 8.959 C 3.535 8.894 3.256 8.51 3.321 8.1 C 3.71 5.64 5.64 3.71 8.1 3.321 C 8.51 3.256 8.894 3.535 8.959 3.944 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 17.47 17.47 C 17.763 17.177 18.237 17.177 18.53 17.47 L 22.53 21.47 C 22.823 21.763 22.823 22.237 22.53 22.53 C 22.237 22.823 21.762 22.823 21.47 22.53 L 17.47 18.53 C 17.177 18.237 17.177 17.763 17.47 17.47 Z" />
    </svg>
  );
}
