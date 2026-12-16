import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Play (`Multimedia1`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export function Multimedia1({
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
      <path d="M 2 3.818 H 2.818 C 3.371 3.818 3.818 3.37 3.818 2.818 V 2 M 22 20.182 H 21.182 C 20.63 20.182 20.182 20.63 20.182 21.182 L 20.182 22" />
      <path d="M 3.818 10.182 V 5.11 C 4.395 4.858 4.858 4.395 5.11 3.818 H 10.182 C 14.316 3.818 16.637 3.818 18.134 4.806 L 20.97 1.97 C 21.263 1.677 21.738 1.677 22.031 1.97 C 22.323 2.263 22.323 2.737 22.031 3.03 L 19.194 5.867 C 20.182 7.363 20.182 9.684 20.182 13.818 V 18.89 C 19.605 19.142 19.142 19.605 18.89 20.182 H 13.818 C 9.684 20.182 7.363 20.182 5.867 19.194 L 19.194 5.867 C 19.056 5.657 18.898 5.463 18.718 5.283 C 18.537 5.102 18.344 4.944 18.134 4.806 L 4.806 18.134 C 3.818 16.637 3.818 14.316 3.818 10.182 Z" />
    </svg>
  );
}
