import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows29`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export function Arrows29({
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
      <path d="M 12 1.25 C 12.414 1.25 12.75 1.586 12.75 2 L 12.75 12.25 H 14.865 C 17.147 12.25 18.436 14.869 17.044 16.677 L 14.179 20.399 C 13.078 21.829 10.922 21.829 9.821 20.399 L 6.956 16.677 C 5.564 14.869 6.853 12.25 9.135 12.25 H 11.25 L 11.25 2 C 11.25 1.586 11.586 1.25 12 1.25 Z" />
    </svg>
  );
}
