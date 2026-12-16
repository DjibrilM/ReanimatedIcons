import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Pause (`Multimedia2`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export function Multimedia2({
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
      <path d="M 3.818 3.818 H 10.182 C 14.896 3.818 17.253 3.818 18.717 5.283 C 20.182 6.747 20.182 9.104 20.182 13.818 V 20.182 M 3.818 3.818 V 10.182 C 3.818 14.896 3.818 17.253 5.283 18.717 C 6.747 20.182 9.104 20.182 13.818 20.182 H 20.182 M 3.818 3.818 H 2 M 3.818 3.818 V 2 M 20.182 20.182 H 22 M 20.182 20.182 L 20.182 22" />
    </svg>
  );
}
