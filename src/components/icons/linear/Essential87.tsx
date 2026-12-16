import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential87`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export function Essential87({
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
      <path d="M 18 4 C 20.39 5.827 22 8.759 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 8.729 3.571 5.824 6 4 M 12 2 V 9" />
    </svg>
  );
}
