import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security18`
 *
 * - Category: `Security`
 * - Animation preset: `inner-pop`
 */
export function Security18({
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
      <path d="M 12 12 V 16 M 12 12 C 10.895 12 10 11.105 10 10 C 10 8.895 10.895 8 12 8 C 13.105 8 14 8.895 14 10 C 14 11.105 13.105 12 12 12 Z M 18.889 16 C 20.491 13.081 20.902 9.75 20.983 7.637 C 21.029 6.427 20.03 5.5 18.818 5.5 H 18.229 C 17.262 5.5 16.479 4.716 16.479 3.75 C 16.479 2.784 15.695 2 14.729 2 H 9.563 C 8.435 2 7.521 2.914 7.521 4.042 C 7.521 5.169 6.607 6.083 5.48 6.083 H 5.171 C 3.963 6.083 2.964 7.002 3.025 8.209 C 3.124 10.16 3.557 13.168 5.111 16 C 5.534 16.77 6.108 17.543 6.745 18.279 C 8.725 20.567 9.715 21.711 12 21.711 C 14.285 21.711 15.275 20.567 17.255 18.279 C 17.893 17.543 18.467 16.77 18.889 16 Z" />
    </svg>
  );
}
