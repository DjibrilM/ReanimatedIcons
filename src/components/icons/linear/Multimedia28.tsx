import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia28`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export function Multimedia28({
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
      <path d="M 7 21.841 L 7.4 21.441 C 7.46 21.381 7.49 21.351 7.515 21.325 C 9.4 19.385 9.4 16.297 7.515 14.356 C 7.49 14.331 7.46 14.301 7.4 14.241 L 7 13.841 M 17 21.841 L 16.6 21.441 C 16.54 21.381 16.51 21.351 16.485 21.325 C 14.6 19.385 14.6 16.297 16.485 14.356 C 16.51 14.331 16.54 14.301 16.6 14.241 L 17 13.841 M 2.509 14.901 C 2.666 14.862 2.831 14.841 3 14.841 C 4.105 14.841 5 15.736 5 16.841 V 18.841 C 5 19.945 4.105 20.841 3 20.841 C 1.895 20.841 1 19.945 1 18.841 V 16.841 C 1 15.906 1.642 15.12 2.509 14.901 Z M 2.509 14.901 L 2.397 14.151 C 1.618 8.963 5.101 4.095 10.263 3.157 C 11.412 2.948 12.588 2.948 13.737 3.157 C 18.899 4.095 22.382 8.963 21.603 14.151 L 21.491 14.901 M 21.491 14.901 C 21.334 14.862 21.169 14.841 21 14.841 C 19.895 14.841 19 15.736 19 16.841 V 18.841 C 19 19.945 19.895 20.841 21 20.841 C 22.105 20.841 23 19.945 23 18.841 V 16.841 C 23 15.906 22.358 15.12 21.491 14.901 Z" />
    </svg>
  );
}
