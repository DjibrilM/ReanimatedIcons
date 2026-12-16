import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Shop10`
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 */
export function Shop10({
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
      <path d="M 20.873 8 C 20.638 8.964 20.295 10.118 19.872 11.546 L 18.889 14.858 C 18.446 16.351 18.224 17.098 17.845 17.693 C 17.19 18.717 16.184 19.468 15.015 19.805 C 14.337 20 13.558 20 12 20 C 10.442 20 9.663 20 8.985 19.805 C 7.816 19.468 6.81 18.717 6.155 17.693 C 5.776 17.098 5.554 16.351 5.111 14.858 L 4.128 11.546 C 3.705 10.118 3.362 8.964 3.127 8 M 20.873 8 H 19 M 20.873 8 H 21 H 22 M 3.127 8 H 2 M 3.127 8 H 5.243 M 14 12 V 16 M 10 12 V 16 M 15 4 L 19 8 M 19 8 H 5.243 M 5.243 8 L 9.243 4" />
    </svg>
  );
}
