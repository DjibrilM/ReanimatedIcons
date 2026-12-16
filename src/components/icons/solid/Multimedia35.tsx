import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia35`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export function Multimedia35({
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
      <path d="M 19.25 7.486 L 10.75 10.036 V 18.478 C 10.75 20.549 9.071 22.228 7 22.228 C 4.929 22.228 3.25 20.549 3.25 18.478 C 3.25 16.407 4.929 14.728 7 14.728 C 7.844 14.728 8.623 15.007 9.25 15.477 V 5.986 C 9.25 4.758 10.064 3.679 11.245 3.342 L 13.287 2.759 L 17.868 1.349 C 19.3 0.908 20.75 1.979 20.75 3.478 V 15.478 C 20.75 17.549 19.071 19.228 17 19.228 C 14.929 19.228 13.25 17.549 13.25 15.478 C 13.25 13.407 14.929 11.728 17 11.728 C 17.844 11.728 18.623 12.007 19.25 12.477 V 7.486 Z" />
    </svg>
  );
}
