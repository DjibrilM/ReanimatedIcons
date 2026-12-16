import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages38`
 *
 * - Category: `Messages`
 * - Animation preset: `envelope`
 */
export function Messages38({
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
      <path d="M 3.446 10.899 C 3.708 9.013 3.869 7.854 4.199 7 C 4.296 6.747 4.408 6.521 4.543 6.311 C 5.06 5.5 5.8 4.856 6.674 4.455 C 7.666 4 8.901 4 11.37 4 H 12.994 C 15.463 4 16.698 4 17.69 4.455 C 18.564 4.856 19.304 5.5 19.822 6.311 C 19.918 6.461 20.002 6.62 20.079 6.79 C 20.469 7.663 20.634 8.853 20.918 10.899 C 21.354 14.04 21.572 15.61 21.093 16.83 C 20.672 17.9 19.895 18.793 18.892 19.357 C 17.75 20 16.165 20 12.994 20 H 11.37 M 4.199 7 L 4.99 7.737 L 4.99 7.737 C 8.323 11.07 9.99 12.737 12.061 12.737 C 14.132 12.737 15.799 11.07 19.132 7.737 L 19.99 6.879 L 20.079 6.79 M 2 18 H 8 M 2 15 H 5" />
    </svg>
  );
}
