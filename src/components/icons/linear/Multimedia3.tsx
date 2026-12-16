import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Stop (`Multimedia3`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export function Multimedia3({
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
      <path d="M 3.818 3.818 H 10.182 C 14.896 3.818 17.253 3.818 18.717 5.283 C 20.182 6.747 20.182 9.104 20.182 13.818 V 20.182 M 3.818 3.818 V 10.182 C 3.818 14.896 3.818 17.253 5.283 18.717 C 6.747 20.182 9.104 20.182 13.818 20.182 H 20.182 M 3.818 3.818 H 2 M 3.818 3.818 V 2 M 20.182 20.182 H 22 M 20.182 20.182 L 20.182 22 M 14 12 C 14 13.105 13.105 14 12 14 C 10.895 14 10 13.105 10 12 C 10 10.895 10.895 10 12 10 C 13.105 10 14 10.895 14 12 Z" />
    </svg>
  );
}
