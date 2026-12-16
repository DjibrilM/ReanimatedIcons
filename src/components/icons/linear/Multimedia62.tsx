import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia62`
 *
 * - Category: `Multimedia`
 * - Animation preset: `volume-wave`
 */
export function Multimedia62({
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
      <path d="M 18.121 10.121 L 20.243 12.242 L 22.364 14.364 M 18.121 14.364 L 22.364 10.121 M 6.915 16.16 L 7.911 16.981 C 10.333 18.978 11.544 19.976 12.56 19.68 C 12.761 19.621 12.952 19.531 13.126 19.413 C 14 18.817 14 17.248 14 14.109 V 9.89 C 14 6.752 14 5.182 13.126 4.587 C 12.952 4.469 12.761 4.379 12.56 4.32 C 11.544 4.024 10.333 5.022 7.911 7.018 L 6.915 7.839 C 6.721 7.999 6.624 8.079 6.526 8.152 C 5.73 8.745 4.775 9.088 3.783 9.137 C 3.661 9.143 3.535 9.143 3.284 9.143 C 3.02 9.143 2.888 9.143 2.778 9.155 C 1.849 9.259 1.116 9.992 1.012 10.92 C 1 11.031 1 11.163 1 11.426 V 12.573 C 1 12.837 1 12.968 1.012 13.079 C 1.116 14.008 1.849 14.741 2.778 14.845 C 2.888 14.857 3.02 14.857 3.284 14.857 C 3.535 14.857 3.661 14.857 3.783 14.863 C 4.775 14.911 5.73 15.254 6.526 15.848 C 6.624 15.921 6.721 16.001 6.915 16.16 Z" />
    </svg>
  );
}
