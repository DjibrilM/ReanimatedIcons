import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential70`
 *
 * - Category: `Essential`
 * - Animation preset: `dots-wave`
 */
export function Essential70({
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
      <path d="M 12 3 C 11.071 3 10.606 3 10.218 3.062 C 8.078 3.4 6.4 5.078 6.062 7.218 C 6 7.606 6 8.071 6 9 L 6 15 C 6 15.929 6 16.394 6.062 16.782 C 6.4 18.922 8.078 20.6 10.218 20.938 C 10.606 21 11.071 21 12 21 C 12.929 21 13.394 21 13.782 20.938 C 15.922 20.6 17.6 18.922 17.938 16.782 C 18 16.394 18 15.929 18 15 V 9 C 18 8.071 18 7.606 17.938 7.218 C 17.6 5.078 15.922 3.4 13.782 3.062 C 13.394 3 12.929 3 12 3 Z M 12 3 L 12 9 M 6 16 V 16 Z M 11 21 C 8.239 21 6 18.761 6 16 C 6 13.239 8.239 11 11 11 H 13 M 11 11 V 11 Z M 13 21 V 21 L 11 21 M 11 21 V 21 Z M 18 16 V 16 Z M 18 16 C 18 18.761 15.761 21 13 21 M 18 16 C 18 13.239 15.761 11 13 11 M 13 11 V 11 Z" />
    </svg>
  );
}
