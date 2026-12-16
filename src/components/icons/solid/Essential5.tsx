import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ShieldAlert (`Essential5`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldWarning
 */
export function Essential5({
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
      <path d="M 8.127 5.014 C 9.948 2.329 13.905 2.329 15.726 5.014 L 20.955 12.724 C 22.091 14.4 22.151 16.589 21.126 18.33 C 19.077 21.805 13.992 21.768 12.051 18.209 C 11.997 18.111 11.856 18.111 11.803 18.209 C 9.861 21.768 4.776 21.805 2.728 18.33 C 1.702 16.589 1.762 14.4 2.899 12.724 L 8.127 5.014 Z" />
    </svg>
  );
}
