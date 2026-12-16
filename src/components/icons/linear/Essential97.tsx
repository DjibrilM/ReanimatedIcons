import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential97`
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 */
export function Essential97({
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
      <path d="M 12 17 V 22 M 17 12 C 17 13.399 16.426 14.663 15.5 15.571 C 14.598 16.455 13.363 17 12 17 M 7 12 C 7 13.399 7.574 14.663 8.5 15.571 C 9.402 16.455 10.637 17 12 17 M 10 22 H 14 M 7 12 H 2 M 12 7 C 10.637 7 9.402 7.545 8.5 8.429 C 7.574 9.337 7 10.601 7 12 M 2 10 L 2 14 M 17 12 H 22 M 12 7 C 13.363 7 14.598 7.545 15.5 8.429 C 16.426 9.337 17 10.601 17 12 M 22 14 V 10 M 12 7 V 2 M 10 2 L 14 2 M 19.657 19.657 L 16 16 L 15.5 15.571 M 18.243 21.071 L 21.071 18.243 M 4.414 4.414 L 8 8 L 8.5 8.429 M 5.829 3 L 3 5.828 M 19.657 4.414 L 16 8 L 15.5 8.429 M 18.243 3 L 21.071 5.828 M 4.415 19.657 L 8 16 L 8.5 15.571 M 5.829 21.071 L 3 18.243" />
    </svg>
  );
}
