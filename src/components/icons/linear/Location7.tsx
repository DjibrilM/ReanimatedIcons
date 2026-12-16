import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Location7`
 *
 * - Category: `Location`
 * - Animation preset: `map-unfold`
 */
export function Location7({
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
      <path d="M 9 4 C 7.944 4 6.889 4.333 6 5 L 3.8 6.65 C 3.296 7.028 3 7.62 3 8.25 V 16.879 C 3 18.474 4.821 19.384 6.097 18.427 C 6.957 17.782 7.978 17.46 9 17.46 M 9 4 C 10.056 4 11.111 4.333 12 5 L 12.097 5.073 C 12.957 5.718 13.978 6.04 15 6.04 M 9 4 V 4.75 V 16.75 V 17.46 M 15 6.04 C 16.022 6.04 17.043 5.718 17.903 5.073 C 19.179 4.116 21 5.026 21 6.621 V 15.25 C 21 15.88 20.704 16.472 20.2 16.85 L 18 18.5 C 17.111 19.167 16.056 19.5 15 19.5 M 15 6.04 V 6.75 V 18.75 V 19.5 M 15 19.5 C 13.944 19.5 12.889 19.167 12 18.5 L 11.903 18.427 C 11.043 17.782 10.022 17.46 9 17.46" />
    </svg>
  );
}
