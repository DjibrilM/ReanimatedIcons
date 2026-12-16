import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent73`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-spin-pop`
 */
export function FilesContent73({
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
      <path d="M 10 12 L 12.121 14.121 M 12.121 14.121 L 14.243 16.243 M 12.121 14.121 L 10 16.243 M 12.121 14.121 L 14.243 12 M 5.131 5.906 C 5.161 5.746 5.199 5.597 5.245 5.455 C 5.739 3.933 6.933 2.739 8.455 2.245 C 9.208 2 10.139 2 12 2 C 13.861 2 14.792 2 15.545 2.245 C 17.067 2.739 18.261 3.933 18.755 5.455 C 18.802 5.597 18.839 5.746 18.869 5.906 M 5.131 5.906 C 6.442 5 8.316 5 12 5 C 15.684 5 17.558 5 18.869 5.906 M 5.131 5.906 C 5.107 5.922 5.084 5.938 5.061 5.955 C 4.637 6.263 4.263 6.637 3.955 7.061 C 3 8.375 3 10.25 3 14 C 3 17.75 3 19.625 3.955 20.939 C 4.263 21.363 4.637 21.737 5.061 22.045 C 6.375 23 8.25 23 12 23 C 15.75 23 17.625 23 18.939 22.045 C 19.363 21.737 19.737 21.363 20.045 20.939 C 21 19.625 21 17.75 21 14 C 21 10.25 21 8.375 20.045 7.061 C 19.737 6.637 19.363 6.263 18.939 5.955 C 18.916 5.938 18.893 5.922 18.869 5.906" />
    </svg>
  );
}
