import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages36`
 *
 * - Category: `Messages`
 * - Animation preset: `envelope`
 */
export function Messages36({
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
      <path d="M 20.918 11.899 C 21.354 15.04 21.572 16.61 21.093 17.83 C 20.672 18.9 19.895 19.793 18.892 20.357 C 17.75 21 16.165 21 12.994 21 H 11.37 C 8.199 21 6.614 21 5.472 20.357 C 4.47 19.793 3.692 18.9 3.271 17.83 C 2.792 16.61 3.01 15.04 3.446 11.899 C 3.708 10.013 3.869 8.854 4.198 8 C 4.296 7.747 4.408 7.521 4.542 7.311 C 5.06 6.5 5.8 5.856 6.674 5.455 C 7.666 5 8.901 5 11.37 5 H 12.994 M 4.198 8 L 4.99 8.737 C 8.323 12.07 9.99 13.737 12.061 13.737 C 13.637 13.737 14.979 12.771 17 10.84 M 21 6 C 21 7.105 20.104 8 19 8 C 17.895 8 17 7.105 17 6 C 17 4.895 17.895 4 19 4 C 20.104 4 21 4.895 21 6 Z" />
    </svg>
  );
}
