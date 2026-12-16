import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential18`
 *
 * - Category: `Essential`
 * - Animation preset: `search-lens`
 */
export function Essential18({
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
      <path d="M 18.53 17.47 C 18.237 17.177 17.763 17.177 17.47 17.47 C 17.177 17.763 17.177 18.238 17.47 18.53 L 21.47 22.53 C 21.762 22.823 22.237 22.823 22.53 22.53 C 22.823 22.237 22.823 21.763 22.53 21.47 L 18.53 17.47 Z" />
      <path d="M 10 1 C 5.029 1 1 5.029 1 10 C 1 14.971 5.029 19 10 19 C 14.971 19 19 14.971 19 10 C 19 5.029 14.971 1 10 1 Z M 7 9.25 C 6.586 9.25 6.25 9.586 6.25 10 C 6.25 10.414 6.586 10.75 7 10.75 H 13 C 13.414 10.75 13.75 10.414 13.75 10 C 13.75 9.586 13.414 9.25 13 9.25 H 7 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
