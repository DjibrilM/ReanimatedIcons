import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia43`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia43({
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
      <path d="M 5.245 15.545 C 5 14.792 5 13.861 5 12 C 5 10.139 5 9.208 5.245 8.455 C 5.739 6.933 6.933 5.739 8.455 5.245 C 9.208 5 10.139 5 12 5 H 14 H 14.766 M 12.25 20.875 L 10.841 19.701 C 10.621 19.518 10.501 19.262 10.484 19 C 10.465 18.723 10.561 18.439 10.774 18.226 L 12 17 M 13 6.875 L 14.409 5.701 C 14.629 5.518 14.749 5.262 14.766 5 C 14.785 4.723 14.689 4.439 14.476 4.226 L 13.25 3 M 19.755 8 C 20 8.786 20 9.756 20 11.698 V 11.698 C 20 13.64 20 14.61 19.755 15.396 C 19.261 16.984 18.067 18.229 16.545 18.745 C 15.792 19 14.861 19 13 19 H 11 H 10.484" />
    </svg>
  );
}
