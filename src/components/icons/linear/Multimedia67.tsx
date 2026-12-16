import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia67`
 *
 * - Category: `Multimedia`
 * - Animation preset: `woofer-bass`
 */
export function Multimedia67({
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
      <path d="M 9 12 C 9 13.657 10.343 15 12 15 C 13.657 15 15 13.657 15 12 C 15 10.343 13.657 9 12 9 C 10.343 9 9 10.343 9 12 Z" />
      <path d="M 18 5 C 18 4.448 18.448 4 19 4 C 19.552 4 20 4.448 20 5 C 20 5.552 19.552 6 19 6 C 18.448 6 18 5.552 18 5 Z" />
      <path d="M 18 19 C 18 18.448 18.448 18 19 18 C 19.552 18 20 18.448 20 19 C 20 19.552 19.552 20 19 20 C 18.448 20 18 19.552 18 19 Z" />
      <path d="M 4 5 C 4 4.448 4.448 4 5 4 C 5.552 4 6 4.448 6 5 C 6 5.552 5.552 6 5 6 C 4.448 6 4 5.552 4 5 Z" />
      <path d="M 4 19 C 4 18.448 4.448 18 5 18 C 5.552 18 6 18.448 6 19 C 6 19.552 5.552 20 5 20 C 4.448 20 4 19.552 4 19 Z" />
      <path d="M 11 23 H 13 C 17.714 23 20.071 23 21.536 21.536 C 23 20.071 23 17.714 23 13 V 11 C 23 6.286 23 3.929 21.536 2.464 C 20.071 1 17.714 1 13 1 H 11 C 6.286 1 3.929 1 2.464 2.464 C 1 3.929 1 6.286 1 11 V 13 C 1 17.714 1 20.071 2.464 21.536 C 3.929 23 6.286 23 11 23 Z M 6 12 C 6 15.314 8.686 18 12 18 C 15.314 18 18 15.314 18 12 C 18 8.686 15.314 6 12 6 C 8.686 6 6 8.686 6 12 Z" />
    </svg>
  );
}
