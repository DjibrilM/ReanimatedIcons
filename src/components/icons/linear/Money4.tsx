import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Money4`
 *
 * - Category: `Money`
 * - Animation preset: `ticket-tear`
 */
export function Money4({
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
      <path d="M 9.936 12.597 L 9.11 9.389 L 8.65 7.672 C 8.273 6.264 8.084 5.56 7.601 5.155 C 7.422 5.005 7.219 4.887 6.999 4.807 C 6.407 4.592 5.703 4.78 4.295 5.158 C 1.924 5.793 0.517 8.23 1.153 10.601 C 1.293 11.126 1.722 11.523 2.256 11.624 L 2.788 11.723 C 4.661 12.075 5.294 14.439 3.848 15.68 L 3.323 16.131 C 2.981 16.424 2.837 16.888 2.954 17.324 C 2.98 17.421 3.018 17.514 3.068 17.601 L 3.255 17.929 C 3.986 19.21 5.346 20 6.82 20 H 9.936 L 11.936 20 L 18.492 20 C 20.946 20 22.936 18.01 22.936 15.556 C 22.936 15.012 22.625 14.517 22.135 14.282 L 21.648 14.048 C 19.929 13.223 19.929 10.777 21.648 9.952 L 22.135 9.718 C 22.625 9.483 22.936 8.988 22.936 8.444 C 22.936 5.99 20.946 4 18.492 4 H 13.936 C 12.051 4 11.108 4 10.522 4.586 C 9.936 5.172 9.936 6.114 9.936 8 V 12.597 Z M 9.936 12.597 V 13" />
      <path d="M 9.936 8 V 9.2 M 9.936 20 V 18.8 M 9.936 12.8 V 15.2" />
    </svg>
  );
}
