import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `LikeSupport7`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `heart-beat`
 */
export function LikeSupport7({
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
      <path d="M 19 8.777 C 18.793 8.106 18.423 7.476 17.855 6.913 C 17.408 6.469 16.943 6.177 16.478 6 M 10.399 4.146 C 8.726 3.084 6.023 2.08 3.689 4.461 C -1.852 10.111 7.65 21 12 21 C 16.35 21 25.852 10.111 20.311 4.461 C 17.977 2.08 15.274 3.084 13.601 4.146 C 12.655 4.746 11.345 4.746 10.399 4.146 Z" />
    </svg>
  );
}
