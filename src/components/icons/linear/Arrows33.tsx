import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows33`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows33({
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
      <path d="M 11 4 C 11.836 3.372 12.874 3 14 3 H 15 C 15.929 3 16.394 3 16.782 3.062 C 18.922 3.4 20.6 5.078 20.938 7.218 C 21 7.606 21 8.071 21 9 V 15 C 21 15.929 21 16.394 20.938 16.782 C 20.6 18.922 18.922 20.6 16.782 20.938 C 16.394 21 15.929 21 15 21 H 14 C 12.874 21 11.836 20.628 11 20 M 3 12 L 16 12 H 17 M 13 16 L 14.763 14.602 C 16.169 13.487 16.872 12.93 16.98 12.251 C 16.993 12.167 17 12.084 17 12 M 13 8 L 14.763 9.398 C 16.169 10.513 16.872 11.07 16.98 11.749 C 16.993 11.833 17 11.916 17 12" />
    </svg>
  );
}
