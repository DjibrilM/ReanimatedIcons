import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Heart (`LikeSupport1`)
 *
 * - Category: `LikeSupport`
 * - Animation preset: `thumb-up`
 * - Aliases: Like
 */
export function LikeSupport1({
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
      <path d="M 8.345 8.315 L 10.575 4.69 C 10.839 4.261 11.307 4 11.81 4 C 12.699 4 13.378 4.792 13.243 5.67 L 13 7.25 C 12.737 8.959 14.059 10.5 15.788 10.5 H 16.478 C 19.015 10.5 20.665 13.17 19.531 15.439 L 18.382 17.736 C 17.535 19.43 15.804 20.5 13.91 20.5 H 11 C 9.652 20.5 8.46 19.833 7.735 18.812 C 7.745 18.709 7.75 18.605 7.75 18.5 V 10.5 C 7.75 10.169 7.701 9.85 7.609 9.549 C 7.786 9.223 8.022 8.84 8.345 8.315 Z" />
      <path d="M 6.25 18.5 C 6.25 19.466 5.466 20.25 4.5 20.25 C 3.534 20.25 2.75 19.466 2.75 18.5 V 10.5 C 2.75 9.534 3.534 8.75 4.5 8.75 C 5.466 8.75 6.25 9.534 6.25 10.5 V 18.5 Z" />
    </svg>
  );
}
