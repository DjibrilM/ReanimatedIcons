import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential55`
 *
 * - Category: `Essential`
 * - Animation preset: `question-tilt`
 */
export function Essential55({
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
      <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z M 13.559 7.661 C 12.587 6.365 10.559 6.694 10.047 8.231 L 9.712 9.237 C 9.581 9.63 9.156 9.843 8.763 9.712 C 8.37 9.581 8.158 9.156 8.288 8.763 L 8.624 7.757 C 9.519 5.072 13.061 4.497 14.759 6.761 C 15.753 8.088 15.684 9.929 14.592 11.176 L 13.673 12.227 C 13.078 12.907 12.75 13.78 12.75 14.683 V 15 C 12.75 15.414 12.414 15.75 12 15.75 C 11.586 15.75 11.25 15.414 11.25 15 V 14.683 C 11.25 13.417 11.71 12.193 12.544 11.239 L 13.463 10.189 C 14.088 9.475 14.128 8.421 13.559 7.661 Z M 12 19 C 12.552 19 13 18.552 13 18 C 13 17.448 12.552 17 12 17 C 11.448 17 11 17.448 11 18 C 11 18.552 11.448 19 12 19 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
