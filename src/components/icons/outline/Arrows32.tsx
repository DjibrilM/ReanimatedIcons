import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Arrows32`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export function Arrows32({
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
      <path d="M 16.677 17.044 C 14.869 18.436 12.25 17.147 12.25 14.865 V 12.75 L 2 12.75 C 1.586 12.75 1.25 12.414 1.25 12 C 1.25 11.586 1.586 11.25 2 11.25 L 12.25 11.25 V 9.135 C 12.25 6.853 14.869 5.564 16.677 6.956 L 20.399 9.821 C 21.829 10.922 21.829 13.078 20.399 14.179 L 16.677 17.044 Z M 13.75 9.135 C 13.75 8.098 14.941 7.512 15.762 8.145 L 19.484 11.01 C 20.134 11.51 20.134 12.49 19.484 12.991 L 15.762 15.855 C 14.941 16.488 13.75 15.902 13.75 14.865 L 13.75 12 L 13.75 9.135 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
