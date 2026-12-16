import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Video (`Multimedia8`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `media-bounce`
 */
export function Multimedia8({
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
      <path d="M 9 9 H 5 M 16.794 16.282 C 16.715 16.652 16.606 16.973 16.455 17.27 C 15.976 18.211 15.211 18.976 14.27 19.455 C 13.2 20 11.8 20 9 20 C 6.2 20 4.8 20 3.73 19.455 C 2.789 18.976 2.024 18.211 1.545 17.27 C 1 16.2 1 14.8 1 12 C 1 9.2 1 7.8 1.545 6.73 C 2.024 5.789 2.789 5.024 3.73 4.545 C 4.8 4 6.2 4 9 4 C 11.8 4 13.2 4 14.27 4.545 C 15.211 5.024 15.976 5.789 16.455 6.73 C 16.606 7.026 16.715 7.348 16.794 7.718 C 17 8.683 17 9.976 17 12 C 17 14.024 17 15.317 16.794 16.282 Z M 16.794 7.718 L 17 7.622 L 17.398 7.448 C 19.926 6.343 21.19 5.791 22.095 6.383 C 23 6.975 23 8.354 23 11.113 V 12.887 C 23 15.646 23 17.025 22.095 17.617 C 21.19 18.209 19.926 17.657 17.398 16.552 L 17 16.378 L 16.794 16.282" />
    </svg>
  );
}
