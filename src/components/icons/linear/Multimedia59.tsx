import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia59`
 *
 * - Category: `Multimedia`
 * - Animation preset: `volume-wave`
 */
export function Multimedia59({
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
      <path d="M 19 15.731 L 19.4 15.331 C 19.46 15.271 19.49 15.241 19.515 15.216 C 21.4 13.275 21.4 10.187 19.515 8.247 C 19.49 8.221 19.46 8.191 19.4 8.131 L 19 7.731 M 7.915 15.892 L 8.911 16.713 C 11.333 18.709 12.544 19.707 13.56 19.411 C 13.761 19.353 13.952 19.262 14.126 19.144 C 15 18.549 15 16.979 15 13.841 V 9.622 C 15 6.483 15 4.914 14.126 4.318 C 13.952 4.2 13.761 4.11 13.56 4.051 C 12.544 3.755 11.333 4.753 8.911 6.75 L 7.915 7.571 C 7.721 7.73 7.624 7.81 7.526 7.883 C 6.73 8.477 5.775 8.82 4.783 8.868 C 4.661 8.874 4.535 8.874 4.284 8.874 C 4.02 8.874 3.888 8.874 3.778 8.887 C 2.849 8.99 2.116 9.723 2.012 10.652 C 2 10.763 2 10.894 2 11.158 V 12.305 C 2 12.568 2 12.7 2.012 12.811 C 2.116 13.739 2.849 14.472 3.778 14.576 C 3.888 14.588 4.02 14.588 4.284 14.588 C 4.535 14.588 4.661 14.588 4.783 14.594 C 5.775 14.643 6.73 14.986 7.526 15.579 C 7.624 15.652 7.721 15.732 7.915 15.892 Z" />
    </svg>
  );
}
