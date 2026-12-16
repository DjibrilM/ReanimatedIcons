import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Message (`Messages1`)
 *
 * - Category: `Messages`
 * - Animation preset: `dots-wave`
 * - Aliases: Chat
 */
export function Messages1({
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
      <path d="M 21.455 4.73 C 22 5.8 22 7.2 22 10 V 11.184 C 22 12.873 22 13.718 21.798 14.407 C 21.319 16.041 20.041 17.319 18.407 17.798 C 17.718 18 16.873 18 15.184 18 H 14.635 L 14.57 18 C 13.55 18.007 12.556 18.325 11.722 18.913 L 11.669 18.951 L 9.058 20.815 C 8.163 21.455 6.987 20.531 7.396 19.51 C 7.685 18.787 7.153 18 6.373 18 H 5.772 C 3.689 18 2 16.311 2 14.228 V 10 C 2 7.2 2 5.8 2.545 4.73 C 3.024 3.789 3.789 3.024 4.73 2.545 C 5.8 2 7.2 2 10 2 H 14 C 16.8 2 18.2 2 19.27 2.545 C 20.211 3.024 20.976 3.789 21.455 4.73 Z M 9 10 C 9 10.552 8.552 11 8 11 C 7.448 11 7 10.552 7 10 C 7 9.448 7.448 9 8 9 C 8.552 9 9 9.448 9 10 Z M 13 10 C 13 10.552 12.552 11 12 11 C 11.448 11 11 10.552 11 10 C 11 9.448 11.448 9 12 9 C 12.552 9 13 9.448 13 10 Z M 16 11 C 16.552 11 17 10.552 17 10 C 17 9.448 16.552 9 16 9 C 15.448 9 15 9.448 15 10 C 15 10.552 15.448 11 16 11 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
