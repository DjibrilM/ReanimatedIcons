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
      <path d="M 12.75 2 C 12.75 1.586 12.414 1.25 12 1.25 C 11.586 1.25 11.25 1.586 11.25 2 L 11.25 12.25 H 9.135 C 6.853 12.25 5.564 14.869 6.956 16.677 L 9.821 20.399 C 10.922 21.829 13.078 21.829 14.179 20.399 L 17.044 16.677 C 18.436 14.869 17.147 12.25 14.865 12.25 H 12.75 L 12.75 2 Z M 8.145 15.762 C 7.512 14.941 8.098 13.75 9.135 13.75 H 11.995 L 12 13.75 L 12.005 13.75 H 14.865 C 15.902 13.75 16.488 14.941 15.855 15.762 L 12.99 19.484 C 12.49 20.134 11.51 20.134 11.009 19.484 L 8.145 15.762 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
