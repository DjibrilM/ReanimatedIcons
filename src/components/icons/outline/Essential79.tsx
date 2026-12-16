import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential79`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential79({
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
      <path d="M 19.53 5.53 C 19.823 5.237 19.823 4.763 19.53 4.47 C 19.237 4.177 18.763 4.177 18.47 4.47 L 12 10.939 L 5.53 4.47 C 5.237 4.177 4.763 4.177 4.47 4.47 C 4.177 4.763 4.177 5.237 4.47 5.53 L 10.939 12 L 4.47 18.47 C 4.177 18.763 4.177 19.237 4.47 19.53 C 4.763 19.823 5.237 19.823 5.53 19.53 L 12 13.061 L 18.47 19.53 C 18.763 19.823 19.237 19.823 19.53 19.53 C 19.823 19.237 19.823 18.763 19.53 18.47 L 13.061 12 L 19.53 5.53 Z" />
    </svg>
  );
}
