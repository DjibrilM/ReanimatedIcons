import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ShieldSearch (`Essential6`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 */
export function Essential6({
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
      <path d="M 2.334 7.708 C 1.723 4.521 4.52 1.723 7.707 2.334 L 16.856 4.089 C 18.845 4.471 20.436 5.976 20.941 7.932 C 21.95 11.838 18.328 15.407 14.439 14.264 C 14.331 14.232 14.231 14.332 14.263 14.439 C 15.407 18.328 11.837 21.95 7.932 20.941 C 5.976 20.436 4.47 18.845 4.089 16.857 L 2.334 7.708 Z" />
    </svg>
  );
}
