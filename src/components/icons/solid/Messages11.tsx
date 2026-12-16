import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages11`
 *
 * - Category: `Messages`
 * - Animation preset: `water-fill`
 */
export function Messages11({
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
      <path d="M 20.455 4.73 C 21 5.8 21 7.2 21 10 V 12.699 C 21 12.978 21 13.118 20.994 13.236 C 20.872 15.812 18.812 17.872 16.236 17.994 C 16.118 18 15.962 18 15.65 18 L 15.57 18 C 14.55 18.007 13.556 18.325 12.722 18.913 L 12.669 18.951 L 10.058 20.815 C 9.163 21.455 7.987 20.531 8.396 19.51 C 8.685 18.787 8.153 18 7.373 18 H 6.772 C 4.689 18 3 16.311 3 14.228 V 10 C 3 7.2 3 5.8 3.545 4.73 C 4.024 3.789 4.789 3.024 5.73 2.545 C 6.8 2 8.2 2 11 2 H 13 C 15.8 2 17.2 2 18.27 2.545 C 19.211 3.024 19.976 3.789 20.455 4.73 Z M 12 8.75 L 16 8.75 C 16.414 8.75 16.75 8.414 16.75 8 C 16.75 7.586 16.414 7.25 16 7.25 L 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 C 11.25 8.414 11.586 8.75 12 8.75 Z M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
