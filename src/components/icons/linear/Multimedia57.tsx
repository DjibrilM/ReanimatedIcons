import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia57`
 *
 * - Category: `Multimedia`
 * - Animation preset: `mic-pulse`
 */
export function Multimedia57({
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
      <path d="M 11.915 15.892 L 12.911 16.713 C 15.333 18.709 16.544 19.707 17.56 19.411 C 17.761 19.353 17.952 19.262 18.126 19.144 C 19 18.549 19 16.979 19 13.841 V 9.622 C 19 6.483 19 4.914 18.126 4.318 C 17.952 4.2 17.761 4.11 17.56 4.051 C 16.544 3.755 15.333 4.753 12.911 6.75 L 11.915 7.571 C 11.721 7.73 11.624 7.81 11.526 7.883 C 10.73 8.477 9.775 8.82 8.783 8.868 C 8.661 8.874 8.535 8.874 8.284 8.874 C 8.02 8.874 7.888 8.874 7.778 8.887 C 6.849 8.99 6.116 9.723 6.012 10.652 C 6 10.763 6 10.894 6 11.158 V 12.305 C 6 12.568 6 12.7 6.012 12.811 C 6.116 13.739 6.849 14.472 7.778 14.576 C 7.888 14.588 8.02 14.588 8.284 14.588 C 8.535 14.588 8.661 14.588 8.783 14.594 C 9.775 14.643 10.73 14.986 11.526 15.579 C 11.624 15.652 11.721 15.732 11.915 15.892 Z" />
    </svg>
  );
}
