import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Wallet (`Money2`)
 *
 * - Category: `Money`
 * - Animation preset: `ticket-tear`
 */
export function Money2({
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
      <path d="M 2 8.444 C 2 8.988 2.312 9.483 2.801 9.718 L 3.289 9.952 C 5.007 10.777 5.007 13.223 3.289 14.048 L 2.801 14.282 C 2.312 14.517 2 15.012 2 15.556 C 2 18.01 3.99 20 6.444 20 H 17.556 C 20.01 20 22 18.01 22 15.556 C 22 15.012 21.688 14.517 21.199 14.282 L 20.711 14.048 C 18.993 13.223 18.993 10.777 20.711 9.952 L 21.199 9.718 C 21.688 9.483 22 8.988 22 8.444 C 22 5.99 20.01 4 17.556 4 H 6.444 C 3.99 4 2 5.99 2 8.444 Z" />
      <path d="M 10 4 V 5.067 M 10 20 V 18.933 M 10 8.267 V 10.4 M 10 13.6 V 15.733" />
    </svg>
  );
}
