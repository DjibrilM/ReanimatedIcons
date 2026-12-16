import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia15`
 *
 * - Category: `Multimedia`
 * - Animation preset: `play-press`
 */
export function Multimedia15({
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
      <path d="M 1 12 C 1 9.321 1 7.982 1.553 7.208 C 2.035 6.532 2.776 6.097 3.592 6.01 C 4.528 5.91 5.667 6.579 7.947 7.919 C 10.227 9.258 11.367 9.928 11.75 10.802 C 12.083 11.565 12.083 12.435 11.75 13.198 C 11.367 14.072 10.227 14.742 7.947 16.081 C 5.667 17.421 4.528 18.09 3.592 17.99 C 2.776 17.903 2.035 17.468 1.553 16.792 C 1 16.018 1 14.679 1 12 Z M 12 12 C 12 9.321 12 7.982 12.553 7.208 C 13.035 6.532 13.776 6.097 14.592 6.01 C 15.528 5.91 16.667 6.579 18.947 7.919 C 21.227 9.258 22.367 9.928 22.75 10.802 C 23.083 11.565 23.083 12.435 22.75 13.198 C 22.367 14.072 21.227 14.742 18.947 16.081 C 16.667 17.421 15.528 18.09 14.592 17.99 C 13.776 17.903 13.035 17.468 12.553 16.792 C 12 16.018 12 14.679 12 12 Z" />
    </svg>
  );
}
