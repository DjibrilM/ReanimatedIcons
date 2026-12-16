import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential95`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential95({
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
      <path d="M 12.919 12.013 C 11.051 8.778 11.396 5.888 11.671 4.035 L 11.7 3.843 C 11.757 3.46 11.813 3.091 11.831 2.791 C 11.842 2.613 11.844 2.417 11.814 2.229 C 11.783 2.044 11.711 1.797 11.517 1.588 C 11.076 1.113 10.457 1.245 10.123 1.352 C 9.726 1.479 9.229 1.731 8.627 2.079 C 3.485 5.047 1.723 11.622 4.692 16.763 C 7.66 21.905 14.235 23.667 19.377 20.698 C 19.979 20.35 20.446 20.046 20.754 19.766 C 21.014 19.53 21.438 19.059 21.247 18.44 C 21.163 18.168 20.985 17.981 20.84 17.863 C 20.692 17.742 20.522 17.646 20.362 17.567 C 20.092 17.433 19.745 17.296 19.385 17.155 L 19.205 17.084 C 17.462 16.395 14.787 15.249 12.919 12.013 Z" />
    </svg>
  );
}
