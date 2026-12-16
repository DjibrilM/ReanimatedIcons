import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential27`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential27({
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
      <path d="M 16 22 L 14.425 21.606 C 13.629 21.407 12.815 21.308 12 21.308 C 11.186 21.308 10.371 21.407 9.575 21.606 L 8 22 M 12 18 V 21 V 21.308 M 13.938 2 H 10.062 C 7.562 2 6.312 2 5.312 2.463 C 4.431 2.872 3.688 3.528 3.173 4.351 C 2.589 5.286 2.434 6.527 2.124 9.008 C 1.736 12.115 1.541 13.669 2.029 14.874 C 2.456 15.932 3.233 16.812 4.229 17.367 C 5.365 18 6.93 18 10.062 18 H 13.938 C 17.07 18 18.636 18 19.771 17.367 C 20.767 16.812 21.544 15.932 21.972 14.874 C 22.459 13.669 22.265 12.115 21.876 9.008 C 21.566 6.527 21.411 5.286 20.827 4.351 C 20.313 3.528 19.569 2.872 18.688 2.463 C 17.688 2 16.438 2 13.938 2 Z" />
    </svg>
  );
}
