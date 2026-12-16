import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential26`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential26({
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
      <path d="M 16 23 L 14.425 22.606 C 13.629 22.407 12.815 22.308 12 22.308 C 11.185 22.308 10.371 22.407 9.575 22.606 L 8 23 M 12 17.943 C 14.162 17.943 16.323 18.09 18.47 18.382 C 20.866 18.709 23 16.847 23 14.428 V 6.093 C 23 4.302 21.719 2.767 19.957 2.447 C 14.695 1.49 9.305 1.49 4.043 2.447 C 2.281 2.767 1 4.302 1 6.093 V 14.428 C 1 16.847 3.134 18.709 5.53 18.382 C 7.677 18.09 9.838 17.943 12 17.943 Z M 12 17.943 V 19 V 22 V 22.308" />
    </svg>
  );
}
