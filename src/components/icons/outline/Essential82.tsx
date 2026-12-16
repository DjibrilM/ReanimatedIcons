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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 12.75 4 C 12.75 3.586 12.414 3.25 12 3.25 C 11.586 3.25 11.25 3.586 11.25 4 L 11.25 11.25 H 4 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 H 11.25 V 20 C 11.25 20.414 11.586 20.75 12 20.75 C 12.414 20.75 12.75 20.414 12.75 20 V 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 12.75 L 12.75 4 Z" />
    </svg>
  );
}
