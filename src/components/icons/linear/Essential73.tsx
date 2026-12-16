import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential73`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-up`
 */
export function Essential73({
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
      <path d="M 10 5 V 7 M 14 5 V 7 M 6 9.103 C 5.943 9.113 5.887 9.125 5.833 9.138 C 4.005 9.577 2.577 11.005 2.138 12.833 C 2.13 12.868 2.122 12.904 2.114 12.94 C 2 13.496 2 14.191 2 15.5 C 2 16.895 2 17.592 2.138 18.167 C 2.577 19.995 4.005 21.423 5.833 21.862 C 6.408 22 7.105 22 8.5 22 H 15.5 C 16.895 22 17.592 22 18.167 21.862 C 19.995 21.423 21.423 19.995 21.862 18.167 C 22 17.592 22 16.895 22 15.5 C 22 14.25 22 13.56 21.9 13.016 M 2.114 12.94 L 2.5 13 L 4.888 13.358 C 9.933 14.115 15.064 14.095 20.103 13.3 L 21.9 13.016 M 21.9 13.016 C 21.889 12.953 21.876 12.892 21.862 12.833 C 21.423 11.005 19.995 9.577 18.167 9.138 C 18.113 9.125 18.057 9.113 18 9.103 M 18 9.103 C 17.453 9 16.762 9 15.5 9 L 8.5 9 C 7.238 9 6.547 9 6 9.103 M 18 9.103 V 9 V 6 C 18 4.114 18 3.172 17.414 2.586 C 16.828 2 15.886 2 14 2 L 10 2 C 8.114 2 7.172 2 6.586 2.586 C 6 3.172 6 4.114 6 6 V 9 V 9.103" />
    </svg>
  );
}
