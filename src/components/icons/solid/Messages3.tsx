import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Send (`Messages3`)
 *
 * - Category: `Messages`
 * - Animation preset: `water-fill`
 */
export function Messages3({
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
      <path d="M 21.455 4.73 C 22 5.8 22 7.2 22 10 V 11.184 C 22 12.873 22 13.718 21.798 14.407 C 21.319 16.041 20.041 17.319 18.407 17.798 C 17.718 18 16.873 18 15.184 18 H 14.635 L 14.57 18 C 13.55 18.007 12.556 18.325 11.722 18.913 L 11.669 18.951 L 9.058 20.815 C 8.163 21.455 6.987 20.531 7.396 19.51 C 7.685 18.787 7.153 18 6.373 18 H 5.772 C 3.689 18 2 16.311 2 14.228 V 10 C 2 7.2 2 5.8 2.545 4.73 C 3.024 3.789 3.789 3.024 4.73 2.545 C 5.8 2 7.2 2 10 2 H 14 C 16.8 2 18.2 2 19.27 2.545 C 20.211 3.024 20.976 3.789 21.455 4.73 Z M 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 C 11.25 8.414 11.586 8.75 12 8.75 H 16 C 16.414 8.75 16.75 8.414 16.75 8 C 16.75 7.586 16.414 7.25 16 7.25 H 12 Z M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
