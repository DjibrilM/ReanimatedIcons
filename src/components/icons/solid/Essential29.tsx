import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential29`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential29({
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
      <path d="M 12 1.25 C 9.377 1.25 7.25 3.377 7.25 6 V 6.25 H 4 C 3.586 6.25 3.25 6.586 3.25 7 C 3.25 7.414 3.586 7.75 4 7.75 H 20 C 20.414 7.75 20.75 7.414 20.75 7 C 20.75 6.586 20.414 6.25 20 6.25 H 16.75 V 6 C 16.75 3.377 14.623 1.25 12 1.25 Z" />
      <path d="M 18.517 12.779 L 18.255 14.665 C 17.97 16.713 17.827 17.738 17.525 18.56 C 16.96 20.099 15.983 21.245 14.816 21.737 C 14.193 22 13.462 22 12 22 C 10.538 22 9.807 22 9.184 21.737 C 8.017 21.245 7.04 20.099 6.475 18.56 C 6.173 17.738 6.03 16.713 5.745 14.665 L 5.483 12.779 C 5.402 12.199 5.328 11.669 5.263 11.183 C 5.128 10.183 5.061 9.684 5.359 9.342 C 5.658 9 6.172 9 7.199 9 H 16.801 C 17.828 9 18.342 9 18.641 9.342 C 18.939 9.684 18.872 10.183 18.737 11.183 C 18.672 11.669 18.598 12.2 18.517 12.779 Z" />
    </svg>
  );
}
