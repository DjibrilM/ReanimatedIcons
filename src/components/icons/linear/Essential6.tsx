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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 8.119 20.215 C 6.442 19.781 5.152 18.417 4.825 16.715 L 3.071 7.566 C 2.559 4.9 4.9 2.559 7.566 3.071 L 16.715 4.825 C 18.417 5.152 19.781 6.442 20.215 8.119 C 21.081 11.471 17.971 14.52 14.65 13.544 C 13.973 13.345 13.345 13.973 13.544 14.65 C 14.52 17.971 11.471 21.081 8.119 20.215 Z" />
    </svg>
  );
}
