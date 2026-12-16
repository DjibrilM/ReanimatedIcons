import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Map (`Location2`)
 *
 * - Category: `Location`
 * - Animation preset: `pin-x-spin`
 */
export function Location2({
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
      <path d="M 14.781 19.7 C 17.091 16.755 20 12.476 20 9.609 C 20 4.854 16.418 1 12 1 C 7.582 1 4 4.854 4 9.609 C 4 12.476 6.909 16.755 9.219 19.7 C 10.424 21.237 11.027 22.005 12 22.005 C 12.973 22.005 13.576 21.237 14.781 19.7 Z M 10.53 7.47 C 10.237 7.177 9.763 7.177 9.47 7.47 C 9.177 7.763 9.177 8.237 9.47 8.53 L 11.061 10.121 L 9.47 11.712 C 9.177 12.005 9.177 12.48 9.47 12.773 C 9.763 13.066 10.237 13.066 10.53 12.773 L 12.121 11.182 L 13.712 12.773 C 14.005 13.066 14.48 13.066 14.773 12.773 C 15.066 12.48 15.066 12.005 14.773 11.712 L 13.182 10.121 L 14.773 8.53 C 15.066 8.237 15.066 7.763 14.773 7.47 C 14.48 7.177 14.005 7.177 13.712 7.47 L 12.121 9.061 L 10.53 7.47 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
