import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia18`
 *
 * - Category: `Multimedia`
 * - Animation preset: `inner-left`
 */
export function Multimedia18({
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
      <path d="M 19 6 V 18 M 6 12 C 6 9.321 6 7.982 6.553 7.208 C 7.035 6.532 7.776 6.097 8.592 6.01 C 9.528 5.91 10.667 6.579 12.947 7.919 C 15.227 9.258 16.367 9.928 16.75 10.802 C 17.083 11.565 17.083 12.435 16.75 13.198 C 16.367 14.072 15.227 14.742 12.947 16.081 C 10.667 17.421 9.528 18.09 8.592 17.99 C 7.776 17.903 7.035 17.468 6.553 16.792 C 6 16.018 6 14.679 6 12 Z" />
    </svg>
  );
}
