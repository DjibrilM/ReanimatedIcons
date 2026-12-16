import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia50`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export function Multimedia50({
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
      <path d="M 12 8 V 16 M 15 9 V 15 M 18 11 V 13 M 9 9 L 9 15 M 6 11 L 6 13 M 21.526 12 C 21.526 14.547 21.526 15.821 20.975 16.895 C 20.899 17.043 20.817 17.186 20.727 17.325 C 20.072 18.339 18.969 18.976 16.763 20.25 C 14.557 21.524 13.454 22.16 12.248 22.22 C 12.083 22.228 11.917 22.228 11.752 22.22 C 10.546 22.16 9.443 21.524 7.237 20.25 C 5.031 18.976 3.928 18.339 3.273 17.325 C 3.183 17.186 3.1 17.043 3.025 16.895 C 2.474 15.821 2.474 14.547 2.474 12 C 2.474 9.453 2.474 8.179 3.025 7.104 C 3.1 6.957 3.183 6.814 3.273 6.675 C 3.928 5.66 5.031 5.024 7.237 3.75 C 9.443 2.476 10.546 1.839 11.752 1.78 C 11.917 1.771 12.083 1.771 12.248 1.78 C 13.454 1.839 14.557 2.476 16.763 3.75 C 18.969 5.024 20.072 5.66 20.727 6.675 C 20.817 6.814 20.899 6.957 20.975 7.104 C 21.526 8.179 21.526 9.453 21.526 12 Z" />
    </svg>
  );
}
