import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows43`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-diag-up`
 */
export function Arrows43({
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
      <path d="M 13 4.192 C 12.399 4.185 11.735 4.185 11 4.185 C 7.25 4.185 5.375 4.185 4.061 5.14 C 3.637 5.448 3.263 5.821 2.955 6.246 C 2 7.56 2 9.435 2 13.185 C 2 16.934 2 18.809 2.955 20.124 C 3.263 20.548 3.637 20.921 4.061 21.23 C 5.375 22.185 7.25 22.185 11 22.185 C 14.75 22.185 16.625 22.185 17.939 21.23 C 18.363 20.921 18.737 20.548 19.045 20.124 C 20 18.809 20 16.934 20 13.185 C 20 12.449 20 11.786 19.993 11.185 M 22.557 8.084 L 22.568 5.602 C 22.576 3.623 22.581 2.633 22.057 1.956 C 21.994 1.874 21.925 1.796 21.852 1.723 C 21.777 1.648 21.698 1.578 21.614 1.513 C 20.937 0.989 19.947 0.993 17.968 1.002 L 15.486 1.013 M 10.536 13.034 L 21.827 1.742 L 21.852 1.723" />
    </svg>
  );
}
