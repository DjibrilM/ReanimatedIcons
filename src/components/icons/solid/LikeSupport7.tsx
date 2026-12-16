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
      fill="currentColor"
      style={{ color }}
      className={className}
      {...props}
    >
      <path d="M 10.399 4.146 C 8.726 3.084 6.023 2.08 3.689 4.461 C -1.852 10.111 7.65 21 12 21 C 16.35 21 25.852 10.111 20.311 4.461 C 17.977 2.08 15.274 3.084 13.601 4.146 C 12.655 4.746 11.345 4.746 10.399 4.146 Z M 16.744 5.299 C 16.357 5.152 15.924 5.346 15.776 5.734 C 15.629 6.121 15.824 6.554 16.211 6.701 C 16.572 6.838 16.948 7.07 17.327 7.445 C 17.808 7.923 18.113 8.447 18.283 8.998 C 18.405 9.394 18.825 9.615 19.221 9.493 C 19.617 9.371 19.839 8.952 19.717 8.556 C 19.473 7.766 19.037 7.029 18.383 6.38 C 17.867 5.868 17.315 5.516 16.744 5.299 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
