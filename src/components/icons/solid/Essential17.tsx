import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential17`
 *
 * - Category: `Essential`
 * - Animation preset: `loupe-plus-spin`
 */
export function Essential17({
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
      <path d="M 10 1 C 5.029 1 1 5.029 1 10 C 1 14.971 5.029 19 10 19 C 14.971 19 19 14.971 19 10 C 19 5.029 14.971 1 10 1 Z M 10.75 7 C 10.75 6.586 10.414 6.25 10 6.25 C 9.586 6.25 9.25 6.586 9.25 7 V 9.25 H 7 C 6.586 9.25 6.25 9.586 6.25 10 C 6.25 10.414 6.586 10.75 7 10.75 H 9.25 V 13 C 9.25 13.414 9.586 13.75 10 13.75 C 10.414 13.75 10.75 13.414 10.75 13 V 10.75 H 13 C 13.414 10.75 13.75 10.414 13.75 10 C 13.75 9.586 13.414 9.25 13 9.25 H 10.75 V 7 Z" fillRule="evenodd" clipRule="evenodd" />
      <path d="M 18.359 17.298 C 18.066 17.005 17.591 17.005 17.298 17.298 C 17.005 17.591 17.005 18.066 17.298 18.359 L 21.298 22.359 C 21.591 22.652 22.066 22.652 22.359 22.359 C 22.651 22.066 22.651 21.591 22.359 21.298 L 18.359 17.298 Z" />
    </svg>
  );
}
