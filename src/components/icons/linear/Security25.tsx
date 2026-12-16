import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security25`
 *
 * - Category: `Security`
 * - Animation preset: `scan-laser`
 */
export function Security25({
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
      <path d="M 2.489 14 C 2.489 14 2.489 14 2.489 14 M 2.489 14 C 2.525 15.303 2.641 16.147 3.025 16.895 C 3.101 17.042 3.183 17.186 3.273 17.325 C 3.928 18.339 5.031 18.976 7.237 20.25 C 8.409 20.927 9.27 21.424 10 21.75 M 23 14 L 21.511 14 L 2.489 14 M 2.489 14 H 1 M 21.511 14 C 21.475 15.303 21.359 16.147 20.975 16.895 C 20.9 17.042 20.817 17.186 20.727 17.325 C 20.072 18.339 18.969 18.976 16.763 20.25 C 15.591 20.927 14.73 21.424 14 21.75 M 21.511 10 C 21.475 8.697 21.359 7.852 20.975 7.104 C 20.9 6.957 20.817 6.814 20.727 6.675 C 20.072 5.66 18.969 5.023 16.763 3.75 C 15.591 3.073 14.73 2.576 14 2.25 M 2.489 10 C 2.525 8.697 2.641 7.852 3.025 7.104 C 3.101 6.957 3.183 6.814 3.273 6.675 C 3.928 5.66 5.031 5.023 7.237 3.75 C 8.409 3.073 9.27 2.576 10 2.25" />
    </svg>
  );
}
