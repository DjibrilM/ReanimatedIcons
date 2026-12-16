import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia34`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export function Multimedia34({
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
      <path d="M 10 18.478 C 10 20.135 8.657 21.478 7 21.478 C 5.343 21.478 4 20.135 4 18.478 C 4 16.821 5.343 15.478 7 15.478 C 8.657 15.478 10 16.821 10 18.478 Z M 10 18.478 V 9.478 M 20 15.478 C 20 17.135 18.657 18.478 17 18.478 C 15.343 18.478 14 17.135 14 15.478 C 14 13.821 15.343 12.478 17 12.478 C 18.657 12.478 20 13.821 20 15.478 Z M 20 15.478 V 6.478 M 10 9.478 L 20 6.478 M 10 9.478 V 5.987 C 10 5.094 10.592 4.309 11.451 4.064 L 13.5 3.478 L 18.088 2.066 C 19.038 1.774 20 2.484 20 3.478 V 6.478" />
    </svg>
  );
}
