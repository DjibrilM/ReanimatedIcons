import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia13`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export function Multimedia13({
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
      <path d="M 14.073 5.207 C 12.341 4.219 10.996 3.452 9.903 2.954 C 8.806 2.455 7.854 2.173 6.929 2.269 C 5.459 2.421 4.122 3.182 3.25 4.367 C 2.7 5.116 2.47 6.076 2.36 7.265 C 2.25 8.45 2.25 9.985 2.25 11.959 V 12.041 C 2.25 14.015 2.25 15.55 2.36 16.735 C 2.47 17.924 2.7 18.884 3.25 19.633 C 4.122 20.818 5.459 21.579 6.929 21.731 C 7.854 21.827 8.806 21.545 9.903 21.046 C 10.996 20.548 12.341 19.781 14.073 18.793 L 14.144 18.753 C 15.875 17.766 17.221 16.999 18.204 16.313 C 19.189 15.625 19.916 14.95 20.297 14.105 C 20.901 12.765 20.901 11.235 20.297 9.895 C 19.916 9.05 19.189 8.375 18.204 7.687 C 17.221 7.001 15.875 6.234 14.144 5.247 L 14.073 5.207 Z" />
    </svg>
  );
}
