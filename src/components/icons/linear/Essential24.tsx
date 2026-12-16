import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential24`
 *
 * - Category: `Essential`
 * - Animation preset: `seal-pop`
 */
export function Essential24({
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
      <path d="M 16 9 L 12.536 13.156 C 11.824 14.011 11.468 14.438 11 14.438 C 10.532 14.438 10.176 14.011 9.464 13.156 L 8 11.4 M 5.595 5.019 C 7.143 5.407 8.719 4.497 9.157 2.962 C 9.973 0.102 14.027 0.102 14.843 2.962 C 15.281 4.497 16.857 5.407 18.405 5.019 C 21.29 4.296 23.317 7.806 21.248 9.943 C 20.138 11.09 20.138 12.91 21.248 14.057 C 23.317 16.194 21.29 19.704 18.405 18.981 C 16.857 18.593 15.281 19.503 14.843 21.038 C 14.027 23.898 9.973 23.898 9.157 21.038 C 8.719 19.503 7.143 18.593 5.595 18.981 C 2.709 19.704 0.683 16.194 2.752 14.057 C 3.862 12.91 3.862 11.09 2.752 9.943 C 0.683 7.806 2.709 4.296 5.595 5.019 Z" />
    </svg>
  );
}
