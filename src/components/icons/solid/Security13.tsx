import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Security13`
 *
 * - Category: `Security`
 * - Animation preset: `water-fill`
 */
export function Security13({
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
      <path d="M 9.563 1.25 C 8.021 1.25 6.771 2.5 6.771 4.042 C 6.771 4.755 6.193 5.333 5.48 5.333 H 5.171 C 3.595 5.333 2.191 6.553 2.276 8.246 C 2.378 10.257 2.825 13.392 4.454 16.361 C 4.91 17.192 5.519 18.009 6.178 18.77 L 6.228 18.828 C 7.175 19.923 7.966 20.836 8.815 21.458 C 9.729 22.127 10.704 22.461 12 22.461 C 13.297 22.461 14.272 22.127 15.185 21.458 C 16.035 20.836 16.825 19.923 17.773 18.828 L 17.822 18.77 C 18.481 18.009 19.09 17.192 19.547 16.361 C 21.23 13.293 21.65 9.827 21.733 7.666 C 21.797 5.98 20.403 4.75 18.818 4.75 H 18.229 C 17.677 4.75 17.229 4.302 17.229 3.75 C 17.229 2.369 16.11 1.25 14.729 1.25 H 9.563 Z" />
    </svg>
  );
}
