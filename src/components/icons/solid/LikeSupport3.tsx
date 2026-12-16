import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Star (`LikeSupport3`)
 *
 * - Category: `LikeSupport`
 * - Animation preset: `star-twinkle`
 */
export function LikeSupport3({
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
      <path d="M 7.836 3.276 C 9.146 -0.759 14.854 -0.759 16.164 3.276 C 16.55 4.462 17.655 5.265 18.902 5.265 C 23.144 5.265 24.907 10.693 21.476 13.186 C 20.467 13.919 20.045 15.218 20.43 16.404 C 21.741 20.438 17.124 23.793 13.692 21.3 C 12.683 20.567 11.317 20.567 10.308 21.3 C 6.876 23.793 2.259 20.438 3.57 16.404 C 3.955 15.218 3.533 13.919 2.524 13.186 C -0.908 10.693 0.856 5.265 5.098 5.265 C 6.345 5.265 7.45 4.462 7.836 3.276 Z M 14.71 6.645 C 14.577 6.253 14.152 6.043 13.759 6.176 C 13.367 6.309 13.157 6.734 13.29 7.127 C 13.721 8.399 14.943 9.234 16.292 9.234 C 16.707 9.234 17.042 8.898 17.042 8.484 C 17.042 8.069 16.707 7.734 16.292 7.734 C 15.553 7.734 14.925 7.278 14.71 6.645 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
