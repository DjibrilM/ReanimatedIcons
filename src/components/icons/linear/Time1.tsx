import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Clock (`Time1`)
 *
 * - Category: `Time`
 * - Animation preset: `doc-flip`
 */
export function Time1({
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
      <path d="M 11 8 V 11.5 C 11 12.328 11.672 13 12.5 13 H 14 M 21 14 V 10 M 16.882 4.914 C 16.386 2.675 14.389 1 12 1 H 10 C 7.612 1 5.614 2.675 5.118 4.914 M 16.882 4.914 C 16.688 4.777 16.483 4.654 16.27 4.545 C 15.2 4 13.8 4 11 4 C 8.2 4 6.8 4 5.73 4.545 C 5.517 4.654 5.312 4.777 5.118 4.914 M 5.118 4.914 C 4.457 5.38 3.916 6.003 3.545 6.73 C 3 7.8 3 9.2 3 12 C 3 14.8 3 16.2 3.545 17.27 C 3.916 17.997 4.457 18.619 5.118 19.086 C 5.312 19.223 5.517 19.346 5.73 19.455 C 6.8 20 8.2 20 11 20 C 13.8 20 15.2 20 16.27 19.455 C 16.483 19.346 16.688 19.223 16.882 19.086 C 17.543 18.62 18.084 17.997 18.455 17.27 C 19 16.2 19 14.8 19 12 C 19 9.2 19 7.8 18.455 6.73 C 18.084 6.003 17.543 5.38 16.882 4.914 M 5.118 19.086 C 5.614 21.325 7.611 23 10 23 H 12 C 14.388 23 16.385 21.325 16.882 19.086" />
    </svg>
  );
}
