import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential72`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-up`
 */
export function Essential72({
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
      <path d="M 10 4 V 6 M 14 4 V 6 M 21.967 13.005 C 22 13.661 22 14.466 22 15.5 C 22 17.83 22 18.995 21.619 19.913 C 21.112 21.139 20.139 22.112 18.913 22.619 C 17.995 23 16.83 23 14.5 23 H 9.5 C 7.17 23 6.005 23 5.087 22.619 C 3.861 22.112 2.888 21.139 2.381 19.913 C 2 18.995 2 17.83 2 15.5 C 2 14.423 2 13.596 2.038 12.926 C 2.081 12.146 2.176 11.581 2.381 11.087 C 2.888 9.861 3.861 8.888 5.087 8.381 C 5.361 8.267 5.657 8.187 6 8.131 C 6.805 8 7.866 8 9.5 8 L 14.5 8 C 16.134 8 17.195 8 18 8.131 C 18.343 8.187 18.639 8.267 18.913 8.381 C 20.139 8.888 21.112 9.861 21.619 11.087 C 21.831 11.597 21.925 12.184 21.967 13.005 Z M 6 8.131 V 8 V 5 C 6 3.114 6 2.172 6.586 1.586 C 7.172 1 8.114 1 10 1 L 14 1 C 15.886 1 16.828 1 17.414 1.586 C 18 2.172 18 3.114 18 5 V 8 V 8.131 M 21.967 13.005 L 20.103 13.3 C 15.064 14.095 9.933 14.115 4.888 13.358 L 2.5 13 L 2.038 12.926" />
    </svg>
  );
}
