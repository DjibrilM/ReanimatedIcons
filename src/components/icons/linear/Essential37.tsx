import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential37`
 *
 * - Category: `Essential`
 * - Animation preset: `battery-charge`
 */
export function Essential37({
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
      <path d="M 9.37 9 L 8.818 9.763 C 8.249 10.55 7.964 10.943 8.004 11.273 C 8.028 11.476 8.125 11.664 8.277 11.802 C 8.523 12.026 9.012 12.028 9.988 12.03 C 10.982 12.033 11.479 12.034 11.726 12.262 C 11.879 12.402 11.975 12.592 11.997 12.797 C 12.033 13.13 11.737 13.525 11.145 14.316 L 10.633 15 M 17.583 9 C 16.912 7.462 15.495 6.333 13.782 6.062 C 13.394 6 12.929 6 12 6 H 8 C 7.071 6 6.606 6 6.218 6.062 C 4.078 6.4 2.4 8.078 2.062 10.218 C 2 10.606 2 11.071 2 12 C 2 12.929 2 13.394 2.062 13.782 C 2.4 15.922 4.078 17.6 6.218 17.938 C 6.606 18 7.071 18 8 18 H 12 C 12.929 18 13.394 18 13.782 17.938 C 15.495 17.667 16.912 16.538 17.583 15 M 17.583 9 C 17.75 9.383 17.871 9.791 17.938 10.218 C 18 10.606 18 11.071 18 12 C 18 12.929 18 13.394 17.938 13.782 C 17.871 14.209 17.75 14.617 17.583 15 M 17.583 9 H 18 H 19 C 20.105 9 21 9.895 21 11 V 13 C 21 14.105 20.105 15 19 15 H 18 H 17.583" />
    </svg>
  );
}
