import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia47`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export function Multimedia47({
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
      <path d="M 5 18 H 5.324 C 6.996 18 8.557 17.164 9.484 15.774 L 12 12 M 12 12 L 14.516 8.226 C 15.443 6.836 17.004 6 18.676 6 H 19 H 19.766 M 12 12 L 14.516 15.774 C 15.443 17.164 17.004 18 18.676 18 H 19 H 19.766 M 12 12 L 9.484 8.226 C 8.557 6.836 6.996 6 5.324 6 H 5 M 18 7.875 L 19.409 6.701 C 19.629 6.518 19.749 6.262 19.766 6 C 19.785 5.723 19.689 5.439 19.476 5.226 L 18.25 4 M 18 19.875 L 19.409 18.701 C 19.629 18.518 19.749 18.262 19.766 18 C 19.785 17.723 19.689 17.439 19.476 17.226 L 18.25 16" />
    </svg>
  );
}
