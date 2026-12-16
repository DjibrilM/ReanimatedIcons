import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential58`
 *
 * - Category: `Essential`
 * - Animation preset: `snake-wave`
 */
export function Essential58({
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
      <path d="M 7 14.857 L 8.46 11.88 C 9.198 10.376 11.366 10.45 12 12 C 12.634 13.55 14.802 13.624 15.54 12.12 L 17 9.143 M 12 21.526 C 9.453 21.526 8.179 21.526 7.104 20.975 C 6.957 20.899 6.814 20.817 6.675 20.727 C 5.66 20.072 5.024 18.969 3.75 16.763 C 2.476 14.557 1.839 13.454 1.78 12.248 C 1.771 12.083 1.771 11.917 1.78 11.752 C 1.839 10.546 2.476 9.443 3.75 7.237 C 5.024 5.031 5.66 3.928 6.675 3.273 C 6.814 3.183 6.957 3.1 7.104 3.025 C 8.179 2.474 9.453 2.474 12 2.474 C 14.547 2.474 15.821 2.474 16.895 3.025 C 17.043 3.1 17.186 3.183 17.325 3.273 C 18.339 3.928 18.976 5.031 20.25 7.237 C 21.524 9.443 22.16 10.546 22.22 11.752 C 22.228 11.917 22.228 12.083 22.22 12.248 C 22.16 13.454 21.524 14.557 20.25 16.763 C 18.976 18.969 18.339 20.072 17.325 20.727 C 17.186 20.817 17.043 20.899 16.895 20.975 C 15.821 21.526 14.547 21.526 12 21.526 Z" />
    </svg>
  );
}
