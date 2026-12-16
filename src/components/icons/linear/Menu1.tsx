import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Menu (`Menu1`)
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 * - Aliases: MenuBurger
 */
export function Menu1({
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
      <path d="M 5 18 H 19 M 5 6 H 19 M 5 12 H 19" />
    </svg>
  );
}
