import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential61`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential61({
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
      <path d="M 2.25 6.373 C 2.25 4.076 4.161 2.25 6.472 2.25 H 17.584 C 19.864 2.25 21.75 4.051 21.75 6.318 C 21.75 7.523 21.204 8.66 20.267 9.43 L 16.747 12.324 C 15.794 13.107 15.25 14.252 15.25 15.452 V 17.182 C 15.25 18.286 14.706 19.315 13.8 19.955 L 11.859 21.326 C 10.385 22.367 8.25 21.375 8.25 19.513 V 15.336 C 8.25 14.193 7.756 13.096 6.88 12.316 L 3.627 9.42 C 2.753 8.641 2.25 7.536 2.25 6.373 Z M 8 6.25 C 7.586 6.25 7.25 6.586 7.25 7 C 7.25 7.414 7.586 7.75 8 7.75 L 16 7.75 C 16.414 7.75 16.75 7.414 16.75 7 C 16.75 6.586 16.414 6.25 16 6.25 L 8 6.25 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
