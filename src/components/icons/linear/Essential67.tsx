import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential67`
 *
 * - Category: `Essential`
 * - Animation preset: `wifi-signal`
 */
export function Essential67({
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
      <path d="M 8 17 C 5.239 17 3 14.761 3 12 C 3 9.239 5.239 7 8 7 M 16 17 C 18.761 17 21 14.761 21 12 C 21 9.239 18.761 7 16 7 M 8 12 H 16" />
    </svg>
  );
}
