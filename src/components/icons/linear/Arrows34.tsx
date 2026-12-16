import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows34`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows34({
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
      <path d="M 13 20 C 12.164 20.628 11.126 21 10 21 H 9 C 8.071 21 7.606 21 7.218 20.938 C 5.078 20.6 3.4 18.922 3.062 16.782 C 3 16.394 3 15.929 3 15 V 9 C 3 8.071 3 7.606 3.062 7.218 C 3.4 5.078 5.078 3.4 7.218 3.062 C 7.606 3 8.071 3 9 3 H 10 C 11.126 3 12.164 3.372 13 4 M 7 12 L 20 12 H 21 M 17 8 L 18.763 9.398 C 20.169 10.513 20.872 11.07 20.98 11.749 C 20.993 11.833 21 11.916 21 12 M 17 16 L 18.763 14.602 C 20.169 13.487 20.872 12.93 20.98 12.251 C 20.993 12.167 21 12.084 21 12" />
    </svg>
  );
}
