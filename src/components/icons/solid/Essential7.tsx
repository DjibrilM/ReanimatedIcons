import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Setting (`Essential7`)
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 * - Aliases: Settings, Gear
 */
export function Essential7({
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
      <path d="M 9.75 12 C 9.75 10.757 10.757 9.75 12 9.75 C 13.243 9.75 14.25 10.757 14.25 12 C 14.25 13.242 13.243 14.25 12 14.25 C 10.757 14.25 9.75 13.242 9.75 12 Z" />
      <path d="M 8.585 3.232 C 9.566 -0.204 14.434 -0.204 15.415 3.232 C 15.718 4.296 16.812 4.928 17.886 4.658 C 21.351 3.79 23.785 8.006 21.3 10.573 C 20.53 11.368 20.53 12.631 21.3 13.426 C 23.785 15.993 21.351 20.209 17.886 19.341 C 16.812 19.071 15.718 19.703 15.415 20.767 C 14.434 24.203 9.566 24.203 8.585 20.767 C 8.281 19.703 7.188 19.071 6.114 19.341 C 2.649 20.209 0.215 15.993 2.7 13.426 C 3.469 12.631 3.469 11.368 2.7 10.573 C 0.215 8.006 2.649 3.79 6.114 4.658 C 7.188 4.928 8.281 4.296 8.585 3.232 Z M 12 8.25 C 9.929 8.25 8.25 9.928 8.25 12 C 8.25 14.071 9.929 15.75 12 15.75 C 14.071 15.75 15.75 14.071 15.75 12 C 15.75 9.928 14.071 8.25 12 8.25 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
