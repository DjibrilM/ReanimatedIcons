import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ShieldCross (`Essential4`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldClose
 */
export function Essential4({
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
      <path d="M 15.654 2.334 C 18.841 1.723 21.638 4.521 21.027 7.708 L 19.273 16.857 C 18.891 18.845 17.386 20.436 15.43 20.941 C 11.524 21.95 7.955 18.328 9.098 14.439 C 9.13 14.332 9.03 14.232 8.923 14.264 C 5.034 15.407 1.412 11.838 2.42 7.932 C 2.926 5.976 4.516 4.471 6.505 4.089 L 15.654 2.334 Z" />
    </svg>
  );
}
