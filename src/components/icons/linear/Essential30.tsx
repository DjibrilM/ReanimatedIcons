import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential30`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential30({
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
      <path d="M 5 9 C 5.093 9.978 5.262 11.19 5.483 12.779 L 5.745 14.665 C 6.03 16.713 6.173 17.738 6.475 18.56 C 7.04 20.099 8.017 21.245 9.184 21.737 C 9.807 22 10.538 22 12 22 C 13.462 22 14.193 22 14.816 21.737 C 15.983 21.245 16.96 20.099 17.525 18.56 C 17.827 17.738 17.97 16.713 18.255 14.665 L 18.517 12.779 C 18.738 11.19 18.907 9.978 19 9 M 20 7 H 4 M 10 18 V 10 M 14 18 V 10 M 16 7 V 6 C 16 3.791 14.209 2 12 2 C 9.791 2 8 3.791 8 6 V 7 H 16 Z" />
    </svg>
  );
}
