import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport4`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `star-twinkle`
 */
export function LikeSupport4({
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
      <path d="M 14 7.886 C 14.323 8.839 15.248 9.484 16.292 9.484 M 5.098 7.015 C 6.67 7.015 8.063 6.002 8.549 4.507 C 9.635 1.164 14.365 1.164 15.451 4.507 C 15.937 6.002 17.33 7.015 18.902 7.015 C 22.417 7.015 23.879 11.513 21.035 13.579 C 19.763 14.503 19.231 16.141 19.717 17.636 C 20.803 20.979 16.977 23.759 14.133 21.693 C 12.861 20.769 11.139 20.769 9.867 21.693 C 7.023 23.759 3.197 20.979 4.283 17.636 C 4.769 16.141 4.237 14.503 2.965 13.579 C 0.121 11.513 1.583 7.015 5.098 7.015 Z" />
    </svg>
  );
}
