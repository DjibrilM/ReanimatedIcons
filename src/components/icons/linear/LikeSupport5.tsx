import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport5`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `heart-beat`
 */
export function LikeSupport5({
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
      <path d="M 13.601 4.146 C 15.274 3.084 17.977 2.08 20.311 4.461 C 25.852 10.111 16.35 21 12 21 C 7.65 21 -1.852 10.111 3.689 4.461 C 6.023 2.08 8.726 3.084 10.399 4.146 C 11.345 4.746 12.655 4.746 13.601 4.146 Z" />
    </svg>
  );
}
