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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 3.147 8.119 C 3.58 6.442 4.945 5.152 6.646 4.825 L 15.796 3.071 C 18.462 2.559 20.802 4.9 20.291 7.566 L 18.536 16.715 C 18.21 18.417 16.92 19.781 15.242 20.215 C 11.891 21.081 8.841 17.971 9.818 14.65 C 10.017 13.973 9.388 13.345 8.711 13.544 C 5.39 14.52 2.281 11.471 3.147 8.119 Z" />
    </svg>
  );
}
