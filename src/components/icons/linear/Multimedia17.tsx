import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia17`
 *
 * - Category: `Multimedia`
 * - Animation preset: `rewind-back`
 */
export function Multimedia17({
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
      <path d="M 5 6 L 5 18 M 18 12 C 18 14.679 18 16.018 17.447 16.792 C 16.965 17.468 16.224 17.903 15.408 17.99 C 14.472 18.09 13.333 17.421 11.053 16.081 C 8.773 14.742 7.633 14.072 7.25 13.198 C 6.917 12.435 6.917 11.565 7.25 10.802 C 7.633 9.928 8.773 9.258 11.053 7.919 C 13.333 6.579 14.472 5.91 15.408 6.01 C 16.224 6.097 16.965 6.532 17.447 7.208 C 18 7.982 18 9.321 18 12 Z" />
    </svg>
  );
}
