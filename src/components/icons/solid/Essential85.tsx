import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential85`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential85({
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
      <path d="M 6.955 2.25 C 6.522 2.25 6.126 2.25 5.803 2.293 C 5.447 2.341 5.072 2.454 4.763 2.763 C 4.454 3.072 4.341 3.447 4.293 3.803 C 4.25 4.126 4.25 4.522 4.25 4.955 L 4.25 21 C 4.25 21.414 4.586 21.75 5 21.75 C 5.414 21.75 5.75 21.414 5.75 21 L 5.75 14.75 H 17.198 C 18.607 14.75 19.75 13.607 19.75 12.198 C 19.75 11.358 19.336 10.571 18.644 10.095 L 18.363 9.902 C 17.379 9.226 17.379 7.774 18.363 7.098 L 18.644 6.905 C 19.336 6.429 19.75 5.642 19.75 4.802 C 19.75 3.393 18.607 2.25 17.198 2.25 L 6.955 2.25 Z" />
    </svg>
  );
}
