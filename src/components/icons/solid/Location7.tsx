import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Location7`
 *
 * - Category: `Location`
 * - Animation preset: `map-unfold`
 */
export function Location7({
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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 8.25 3.299 C 7.293 3.424 6.361 3.791 5.55 4.4 L 3.35 6.05 C 2.658 6.569 2.25 7.384 2.25 8.25 V 16.879 C 2.25 19.092 4.776 20.355 6.547 19.027 C 7.062 18.641 7.646 18.391 8.25 18.279 V 3.299 Z" />
      <path d="M 9.75 18.279 C 10.354 18.391 10.938 18.641 11.453 19.027 L 11.55 19.1 C 12.361 19.708 13.293 20.075 14.25 20.201 V 5.221 C 13.646 5.109 13.062 4.859 12.547 4.472 L 12.45 4.4 C 11.639 3.791 10.707 3.424 9.75 3.299 V 18.279 Z" />
      <path d="M 15.75 5.221 V 20.201 C 16.707 20.075 17.639 19.708 18.45 19.1 L 20.65 17.45 C 21.342 16.93 21.75 16.115 21.75 15.25 V 6.621 C 21.75 4.408 19.224 3.145 17.453 4.472 C 16.938 4.859 16.354 5.109 15.75 5.221 Z" />
    </svg>
  );
}
