import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential62`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential62({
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
      <path d="M 6.472 2.25 C 4.161 2.25 2.25 4.076 2.25 6.373 C 2.25 7.536 2.753 8.641 3.627 9.42 L 6.88 12.316 C 7.756 13.096 8.25 14.193 8.25 15.336 V 19.513 C 8.25 21.375 10.385 22.367 11.859 21.326 L 13.8 19.955 C 14.706 19.315 15.25 18.286 15.25 17.182 V 15.452 C 15.25 14.252 15.794 13.107 16.747 12.324 L 20.267 9.43 C 21.204 8.66 21.75 7.523 21.75 6.318 C 21.75 4.051 19.864 2.25 17.584 2.25 H 6.472 Z" />
    </svg>
  );
}
