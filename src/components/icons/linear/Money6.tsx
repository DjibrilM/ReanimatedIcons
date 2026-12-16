import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Money6`
 *
 * - Category: `Money`
 * - Animation preset: `percent-write`
 */
export function Money6({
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
      <path d="M 9 15 L 14.657 9.343 M 22 8.444 C 22 8.988 21.688 9.483 21.199 9.718 L 20.711 9.952 C 18.993 10.777 18.993 13.223 20.711 14.048 L 21.199 14.282 C 21.688 14.517 22 15.012 22 15.556 C 22 18.01 20.01 20 17.556 20 H 6.444 C 3.99 20 2 18.01 2 15.556 C 2 15.012 2.312 14.517 2.801 14.282 L 3.289 14.048 C 5.007 13.223 5.007 10.777 3.289 9.952 L 2.801 9.718 C 2.312 9.483 2 8.988 2 8.444 C 2 5.99 3.99 4 6.444 4 H 17.556 C 20.01 4 22 5.99 22 8.444 Z" />
      <path d="M 8 9 C 8 9.552 8.448 10 9 10 C 9.552 10 10 9.552 10 9 C 10 8.448 9.552 8 9 8 C 8.448 8 8 8.448 8 9 Z" />
      <path d="M 14 15 C 14 15.552 14.448 16 15 16 C 15.552 16 16 15.552 16 15 C 16 14.448 15.552 14 15 14 C 14.448 14 14 14.448 14 15 Z" />
    </svg>
  );
}
