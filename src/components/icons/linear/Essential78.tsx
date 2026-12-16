import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential78`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential78({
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
      <path d="M 10.5 14.795 L 6.5 21.723 M 18.986 10.076 C 18.539 9.43 17.977 8.852 17.309 8.373 C 17.029 8.173 16.678 7.97 15.974 7.563 L 14.025 6.438 C 13.322 6.032 12.97 5.829 12.656 5.687 C 11.904 5.346 11.118 5.148 10.331 5.085 C 7.938 4.892 5.542 5.943 4.078 7.986 C 3.877 8.265 3.674 8.617 3.268 9.321 C 3.21 9.421 3.181 9.472 3.16 9.516 C 2.964 9.951 3.101 10.464 3.489 10.742 C 3.529 10.771 3.579 10.8 3.68 10.858 L 10.469 14.777 L 10.5 14.795 L 17.32 18.733 C 17.42 18.791 17.47 18.82 17.515 18.84 C 17.95 19.037 18.463 18.899 18.741 18.512 C 18.769 18.472 18.798 18.421 18.856 18.321 C 19.263 17.617 19.466 17.265 19.608 16.952 C 20.647 14.659 20.355 12.053 18.986 10.076 Z M 10.331 5.085 L 10.669 4.501 C 12.049 2.109 15.107 1.29 17.499 2.671 C 19.89 4.051 20.71 7.109 19.329 9.501 L 19.023 10.031 L 18.986 10.076" />
    </svg>
  );
}
