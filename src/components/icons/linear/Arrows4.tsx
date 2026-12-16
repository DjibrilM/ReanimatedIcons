import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ArrowRight (`Arrows4`)
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export function Arrows4({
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
      <path d="M 20 11 C 20.628 11.836 21 12.874 21 14 V 15 C 21 15.929 21 16.394 20.938 16.782 C 20.6 18.922 18.922 20.6 16.782 20.938 C 16.394 21 15.929 21 15 21 H 9 C 8.071 21 7.606 21 7.218 20.938 C 5.078 20.6 3.4 18.922 3.062 16.782 C 3 16.394 3 15.929 3 15 V 14 C 3 12.874 3.372 11.836 4 11 M 12 17 V 4 V 3 M 8 7 L 9.398 5.237 C 10.513 3.831 11.07 3.128 11.749 3.02 C 11.833 3.007 11.916 3 12 3 M 16 7 L 14.602 5.237 C 13.487 3.831 12.93 3.128 12.251 3.02 C 12.167 3.007 12.084 3 12 3" />
    </svg>
  );
}
