import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia55`
 *
 * - Category: `Multimedia`
 * - Animation preset: `slash-strike`
 */
export function Multimedia55({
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
      <path d="M 20 10 C 20 14.418 16.418 18 12 18 M 12 18 C 7.582 18 4 14.418 4 10 M 12 18 V 19 V 21 V 21.654 M 14 22 L 13.213 21.803 C 12.815 21.704 12.407 21.654 12 21.654 C 11.593 21.654 11.185 21.704 10.787 21.803 L 10 22 M 10.5 10 L 10.735 9.922 C 11.556 9.648 12.444 9.648 13.265 9.922 L 13.5 10 M 10 6.5 L 10.787 6.303 C 11.584 6.104 12.416 6.104 13.213 6.303 L 14 6.5 M 12 14 C 9.791 14 8 12.209 8 10 V 6 C 8 3.791 9.791 2 12 2 C 14.209 2 16 3.791 16 6 V 10 C 16 12.209 14.209 14 12 14 Z" />
    </svg>
  );
}
