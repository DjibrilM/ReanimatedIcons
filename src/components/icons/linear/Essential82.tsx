import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential82`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-spin-pop`
 */
export function Essential82({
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
      <path d="M 4 12 H 12 M 12 12 H 20 M 12 12 V 20 M 12 12 L 12 4" />
    </svg>
  );
}
