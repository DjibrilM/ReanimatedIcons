import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ShieldAlert (`Essential5`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldWarning
 */
export function Essential5({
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
      <path d="M 15.799 5.264 C 13.978 2.579 10.022 2.579 8.201 5.264 L 2.972 12.974 C 1.835 14.65 1.775 16.839 2.801 18.58 C 4.849 22.055 9.934 22.018 11.876 18.459 C 11.929 18.361 12.07 18.361 12.124 18.459 C 14.065 22.018 19.151 22.055 21.199 18.58 C 22.225 16.839 22.165 14.65 21.028 12.974 L 15.799 5.264 Z M 9.442 6.106 C 10.668 4.298 13.332 4.298 14.558 6.106 L 19.786 13.816 C 20.595 15.008 20.641 16.573 19.907 17.818 C 18.44 20.307 14.815 20.259 13.441 17.741 C 12.819 16.6 11.181 16.6 10.559 17.741 C 9.185 20.259 5.56 20.307 4.093 17.818 C 3.359 16.573 3.405 15.008 4.213 13.816 L 9.442 6.106 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
