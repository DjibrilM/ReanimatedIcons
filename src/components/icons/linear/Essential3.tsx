import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ShieldCheck (`Essential3`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldDone
 */
export function Essential3({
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
      <path d="M 5.536 17.925 L 6.95 16.51 M 6.243 21.46 L 7.657 20.046 M 2 17.218 L 3.414 15.803 M 3.588 7.777 C 4.022 6.099 5.386 4.809 7.088 4.483 L 16.237 2.728 C 18.903 2.217 21.244 4.557 20.732 7.223 L 18.978 16.372 C 18.651 18.074 17.361 19.439 15.684 19.872 C 12.332 20.738 9.283 17.628 10.259 14.308 C 10.458 13.631 9.83 13.002 9.153 13.201 C 5.832 14.177 2.722 11.128 3.588 7.777 Z" />
    </svg>
  );
}
