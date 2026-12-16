import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users9`
 *
 * - Category: `Users`
 * - Animation preset: `users-split`
 */
export function Users9({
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
      <path d="M 18.5 7.75 C 18.5 5.679 16.821 4 14.75 4 C 12.679 4 11 5.679 11 7.75 C 11 9.821 12.679 11.5 14.75 11.5 C 16.821 11.5 18.5 9.821 18.5 7.75 Z" />
      <path d="M 11.401 4.382 C 10.536 5.242 10 6.434 10 7.75 C 10 9.066 10.536 10.258 11.401 11.118 C 10.903 11.363 10.342 11.5 9.75 11.5 C 7.679 11.5 6 9.821 6 7.75 C 6 5.679 7.679 4 9.75 4 C 10.342 4 10.903 4.137 11.401 4.382 Z" />
      <path d="M 21.5 16.75 C 21.5 14.679 19.821 13 17.75 13 H 11.75 C 9.679 13 8 14.679 8 16.75 C 8 18.821 9.679 20.5 11.75 20.5 H 17.75 C 19.821 20.5 21.5 18.821 21.5 16.75 Z" />
      <path d="M 7 16.75 C 7 17.775 7.325 18.724 7.877 19.5 H 6.75 C 4.679 19.5 3 17.821 3 15.75 C 3 13.679 4.679 12 6.75 12 H 11.75 C 9.127 12 7 14.127 7 16.75 Z" />
    </svg>
  );
}
