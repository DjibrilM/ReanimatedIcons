import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Messages34`
 *
 * - Category: `Messages`
 * - Animation preset: `envelope`
 */
export function Messages34({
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
      <path d="M 4.214 6.961 C 4.308 6.724 4.415 6.51 4.543 6.311 C 5.06 5.5 5.8 4.856 6.674 4.455 C 7.666 4 8.901 4 11.37 4 H 12.994 C 15.463 4 16.698 4 17.69 4.455 C 18.564 4.856 19.304 5.5 19.822 6.311 C 19.918 6.461 20.002 6.62 20.078 6.79 C 20.469 7.663 20.634 8.853 20.918 10.899 C 21.354 14.04 21.572 15.61 21.093 16.83 C 20.672 17.9 19.894 18.793 18.892 19.357 C 17.75 20 16.165 20 12.994 20 H 11.37 C 8.199 20 6.614 20 5.472 19.357 C 4.469 18.793 3.692 17.9 3.271 16.83 C 2.792 15.61 3.01 14.04 3.446 10.899 C 3.712 8.984 3.874 7.818 4.214 6.961 Z M 20.078 6.79 L 19.99 6.879 L 19.132 7.737 C 15.798 11.07 14.132 12.737 12.061 12.737 C 9.99 12.737 8.323 11.07 4.99 7.737 L 4.214 6.961" />
    </svg>
  );
}
