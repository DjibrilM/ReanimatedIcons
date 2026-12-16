import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia53`
 *
 * - Category: `Multimedia`
 * - Animation preset: `mic-pulse`
 */
export function Multimedia53({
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
      <path d="M 16 10 V 6 C 16 3.791 14.209 2 12 2 C 9.791 2 8 3.791 8 6 V 10 C 8 12.209 9.791 14 12 14 C 14.209 14 16 12.209 16 10 Z M 16 10 V 9.5 M 20 10 C 20 14.418 16.418 18 12 18 M 12 18 C 7.582 18 4 14.418 4 10 M 12 18 V 21 L 12.023 21.654 M 10 22 L 10.787 21.803 C 11.193 21.702 11.608 21.652 12.023 21.654 M 14 22 L 13.213 21.803 C 12.822 21.706 12.423 21.656 12.023 21.654 M 12.5 6.5 L 12.619 6.54 C 13.521 6.84 14.49 6.877 15.413 6.647 C 15.711 6.572 16 6.798 16 7.106 V 9.5 M 12 9.5 L 12.787 9.697 C 13.584 9.896 14.416 9.896 15.213 9.697 L 16 9.5" />
    </svg>
  );
}
