import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Users10`
 *
 * - Category: `Users`
 * - Animation preset: `users-split`
 */
export function Users10({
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
      <path d="M 6 7.75 C 6 5.679 7.679 4 9.75 4 C 11.821 4 13.5 5.679 13.5 7.75 C 13.5 9.821 11.821 11.5 9.75 11.5 C 7.679 11.5 6 9.821 6 7.75 Z" />
      <path d="M 13.099 4.382 C 13.964 5.242 14.5 6.434 14.5 7.75 C 14.5 9.066 13.964 10.258 13.099 11.118 C 13.597 11.363 14.158 11.5 14.75 11.5 C 16.821 11.5 18.5 9.821 18.5 7.75 C 18.5 5.679 16.821 4 14.75 4 C 14.158 4 13.597 4.137 13.099 4.382 Z" />
      <path d="M 3 16.75 C 3 14.679 4.679 13 6.75 13 H 12.75 C 14.821 13 16.5 14.679 16.5 16.75 C 16.5 18.821 14.821 20.5 12.75 20.5 H 6.75 C 4.679 20.5 3 18.821 3 16.75 Z" />
      <path d="M 17.5 16.75 C 17.5 17.775 17.175 18.724 16.623 19.5 H 17.75 C 19.821 19.5 21.5 17.821 21.5 15.75 C 21.5 13.679 19.821 12 17.75 12 H 12.75 C 15.373 12 17.5 14.127 17.5 16.75 Z" />
    </svg>
  );
}
