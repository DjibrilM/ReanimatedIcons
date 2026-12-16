import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential86`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential86({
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
      <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 12.423 22.726 12.84 22.678 13.25 L 20.838 13.25 C 19.132 13.25 18.091 13.25 17.223 13.531 C 15.473 14.1 14.1 15.473 13.531 17.223 C 13.25 18.091 13.25 19.132 13.25 20.838 L 13.25 22.678 C 12.84 22.726 12.423 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z" />
      <path d="M 14.75 22.395 C 18.478 21.411 21.411 18.478 22.395 14.75 H 21 C 19.08 14.75 18.298 14.759 17.687 14.958 C 16.393 15.378 15.378 16.393 14.958 17.687 C 14.759 18.298 14.75 19.08 14.75 21 V 22.395 Z" />
    </svg>
  );
}
