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
      fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 3.447 18.199 C 2.567 16.706 2.62 14.829 3.593 13.395 L 8.821 5.685 C 10.345 3.438 13.655 3.438 15.179 5.685 L 20.407 13.395 C 21.38 14.829 21.433 16.706 20.553 18.199 C 18.795 21.181 14.44 21.139 12.782 18.1 C 12.445 17.481 11.555 17.481 11.217 18.1 C 9.56 21.139 5.205 21.181 3.447 18.199 Z" />
    </svg>
  );
}
