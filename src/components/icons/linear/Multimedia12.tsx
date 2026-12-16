import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia12`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export function Multimedia12({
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
      <path d="M 3 12 C 3 7.982 3 5.973 3.854 4.812 C 4.6 3.799 5.745 3.146 7.006 3.015 C 8.452 2.865 10.213 3.869 13.737 5.878 C 17.26 7.887 19.022 8.892 19.613 10.203 C 20.129 11.347 20.129 12.653 19.613 13.797 C 19.022 15.108 17.26 16.113 13.737 18.122 C 10.213 20.131 8.452 21.135 7.006 20.985 C 5.745 20.854 4.6 20.201 3.854 19.188 C 3 18.027 3 16.018 3 12 Z" />
    </svg>
  );
}
