import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia25`
 *
 * - Category: `Multimedia`
 * - Animation preset: `pause-bars`
 */
export function Multimedia25({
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
      <path d="M 9 21 V 3 M 15 21 L 15 3" />
    </svg>
  );
}
