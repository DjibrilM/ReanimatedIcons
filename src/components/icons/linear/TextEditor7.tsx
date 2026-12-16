import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `TextEditor7`
 *
 * - Category: `TextEditor`
 * - Animation preset: `menu-morph`
 */
export function TextEditor7({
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
      <path d="M 5 14 H 19 M 5 18 H 19 M 5 6 H 19 M 5 10 H 19" />
    </svg>
  );
}
