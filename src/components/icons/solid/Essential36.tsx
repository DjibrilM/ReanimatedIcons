import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential36`
 *
 * - Category: `Essential`
 * - Animation preset: `battery-charge`
 */
export function Essential36({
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
      <path d="M 8 6 H 12 C 12.929 6 13.394 6 13.782 6.062 C 15.495 6.333 16.912 7.462 17.583 9 H 19 C 20.105 9 21 9.895 21 11 V 13 C 21 14.105 20.105 15 19 15 H 17.583 C 16.912 16.538 15.495 17.667 13.782 17.938 C 13.394 18 12.929 18 12 18 H 8 C 7.071 18 6.606 18 6.218 17.938 C 4.078 17.6 2.4 15.922 2.062 13.782 C 2 13.394 2 12.929 2 12 C 2 11.071 2 10.606 2.062 10.218 C 2.4 8.078 4.078 6.4 6.218 6.062 C 6.606 6 7.071 6 8 6 Z M 6.671 9.665 C 6.486 9.294 6.035 9.144 5.665 9.329 C 5.294 9.514 5.144 9.965 5.329 10.335 L 5.435 10.547 C 5.892 11.462 5.892 12.538 5.435 13.453 L 5.329 13.665 C 5.144 14.035 5.294 14.486 5.665 14.671 C 6.035 14.856 6.486 14.706 6.671 14.335 L 6.776 14.124 C 7.445 12.787 7.445 11.213 6.776 9.876 L 6.671 9.665 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
