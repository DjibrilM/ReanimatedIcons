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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 5.5 20.5 C 4.119 20.5 3 19.381 3 18 V 10 C 3 8.619 4.119 7.5 5.5 7.5 C 6.881 7.5 8 8.619 8 10 V 18 C 8 19.381 6.881 20.5 5.5 20.5 Z M 9.345 8.315 L 11.575 4.69 C 11.839 4.261 12.307 4 12.81 4 C 13.699 4 14.378 4.792 14.243 5.67 L 14 7.25 C 13.737 8.959 15.059 10.5 16.788 10.5 H 17.478 C 20.015 10.5 21.665 13.17 20.531 15.439 L 19.382 17.736 C 18.535 19.43 16.804 20.5 14.91 20.5 H 12 C 9.791 20.5 8 18.709 8 16.5 V 13.066 C 8 11.923 8 11.352 8.125 10.803 C 8.163 10.636 8.21 10.47 8.266 10.308 C 8.447 9.774 8.746 9.288 9.345 8.315 Z" />
    </svg>
  );
}
