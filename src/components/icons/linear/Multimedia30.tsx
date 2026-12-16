import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia30`
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export function Multimedia30({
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
      <path d="M 7.5 3.75 V 3.929 C 7.5 4.796 6.796 5.5 5.929 5.5 C 3.759 5.5 2 7.259 2 9.429 V 14 C 2 17.273 2 18.91 2.737 20.112 C 3.149 20.785 3.715 21.351 4.388 21.763 C 5.59 22.5 7.227 22.5 10.5 22.5 H 13.5 C 16.773 22.5 18.41 22.5 19.612 21.763 C 20.285 21.351 20.851 20.785 21.263 20.112 C 22 18.91 22 17.273 22 14 V 9.429 C 22 7.259 20.241 5.5 18.071 5.5 C 17.204 5.5 16.5 4.796 16.5 3.929 V 3.75 C 16.5 2.784 15.716 2 14.75 2 H 9.25 C 8.284 2 7.5 2.784 7.5 3.75 Z M 8 13.5 C 8 15.709 9.791 17.5 12 17.5 C 14.209 17.5 16 15.709 16 13.5 C 16 11.291 14.209 9.5 12 9.5 C 9.791 9.5 8 11.291 8 13.5 Z" />
      <path d="M 17 9.5 C 17 10.052 17.448 10.5 18 10.5 C 18.552 10.5 19 10.052 19 9.5 C 19 8.948 18.552 8.5 18 8.5 C 17.448 8.5 17 8.948 17 9.5 Z" />
    </svg>
  );
}
