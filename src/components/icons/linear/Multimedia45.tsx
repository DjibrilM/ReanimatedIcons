import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia45`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia45({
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
      <path d="M 12 15 V 9.414 C 12 8.892 11.369 8.631 11 9 L 10 10 M 7.495 18.768 C 8.241 19 9.171 19 11 19 H 13 C 14.861 19 15.792 19 16.545 18.755 C 18.067 18.261 19.261 17.067 19.755 15.545 C 20 14.792 20 13.861 20 12 C 20 10.139 20 9.208 19.755 8.455 M 9.25 20.875 L 7.841 19.701 C 7.557 19.464 7.439 19.105 7.495 18.768 C 7.528 18.57 7.62 18.38 7.774 18.226 L 9 17 M 4.245 15.545 C 4 14.792 4 13.861 4 12 C 4 10.139 4 9.208 4.245 8.455 C 4.739 6.933 5.933 5.739 7.455 5.245 C 8.208 5 9.139 5 11 5 H 16.5 H 16.766 M 15 6.875 L 16.409 5.701 C 16.629 5.518 16.749 5.262 16.766 5 C 16.785 4.723 16.689 4.439 16.476 4.226 L 15.25 3" />
    </svg>
  );
}
