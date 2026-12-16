import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Shield (`Essential2`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 */
export function Essential2({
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
      <path d="M 12 20.998 V 18.998 M 15 22.998 V 20.998 M 9 22.998 L 9 20.998 M 3.447 15.199 C 2.567 13.706 2.62 11.829 3.593 10.395 L 8.821 2.685 C 10.345 0.438 13.655 0.438 15.179 2.685 L 20.407 10.395 C 21.38 11.829 21.433 13.706 20.553 15.199 C 18.795 18.181 14.44 18.139 12.782 15.1 C 12.445 14.481 11.555 14.481 11.217 15.1 C 9.56 18.139 5.205 18.181 3.447 15.199 Z" />
    </svg>
  );
}
