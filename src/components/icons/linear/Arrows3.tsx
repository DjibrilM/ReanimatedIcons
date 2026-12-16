import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ArrowLeft (`Arrows3`)
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export function Arrows3({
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
      <path d="M 20 11 C 20.628 11.836 21 12.874 21 14 V 15 C 21 15.929 21 16.394 20.938 16.782 C 20.6 18.922 18.922 20.6 16.782 20.938 C 16.394 21 15.929 21 15 21 H 9 C 8.071 21 7.606 21 7.218 20.938 C 5.078 20.6 3.4 18.922 3.062 16.782 C 3 16.394 3 15.929 3 15 V 14 C 3 12.874 3.372 11.836 4 11 M 12 3 V 16 V 17 M 8 13 L 9.398 14.763 C 10.513 16.169 11.07 16.872 11.749 16.98 C 11.833 16.993 11.916 17 12 17 M 16 13 L 14.602 14.763 C 13.487 16.169 12.93 16.872 12.251 16.98 C 12.167 16.993 12.084 17 12 17" />
    </svg>
  );
}
