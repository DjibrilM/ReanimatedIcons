import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Shop12`
 *
 * - Category: `Shop`
 * - Animation preset: `cart-roll`
 */
export function Shop12({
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
      <path d="M 2.053 6.211 H 18.445 C 20.391 6.211 21.364 6.211 21.942 6.756 C 22.084 6.89 22.206 7.045 22.304 7.215 C 22.699 7.904 22.473 8.85 22.019 10.743 C 21.283 13.815 20.915 15.351 19.89 16.357 C 19.632 16.611 19.347 16.835 19.04 17.027 C 17.823 17.789 16.243 17.789 13.084 17.789 H 12.579 C 8.927 17.789 7.1 17.789 5.766 16.785 C 5.704 16.739 5.644 16.692 5.586 16.643 C 4.298 15.579 3.872 13.803 3.021 10.252 L 2.053 6.211 Z M 2.053 6.211 L 1 2 M 16 14 H 10" />
      <path d="M 10.474 20.947 C 10.474 21.529 10.002 22 9.421 22 C 8.84 22 8.368 21.529 8.368 20.947 C 8.368 20.366 8.84 19.895 9.421 19.895 C 10.002 19.895 10.474 20.366 10.474 20.947 Z" />
      <path d="M 16.79 20.947 C 16.79 21.529 16.318 22 15.737 22 C 15.156 22 14.684 21.529 14.684 20.947 C 14.684 20.366 15.156 19.895 15.737 19.895 C 16.318 19.895 16.79 20.366 16.79 20.947 Z" />
    </svg>
  );
}
