import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential33`
 *
 * - Category: `Essential`
 * - Animation preset: `pie-wedge`
 */
export function Essential33({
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
      <path d="M 18.483 18.499 C 19.099 17.577 19.537 16.553 19.779 15.482 C 20.022 14.405 19.105 13.499 18 13.499 H 16 C 13.239 13.499 11 11.26 11 8.499 V 6.499 C 11 5.394 10.094 4.477 9.016 4.72 C 7.945 4.962 6.922 5.399 6 6.016 C 4.52 7.005 3.366 8.41 2.685 10.055 C 2.004 11.699 1.826 13.509 2.173 15.255 C 2.52 17 3.377 18.604 4.636 19.863 C 5.895 21.121 7.498 21.979 9.244 22.326 C 10.99 22.673 12.8 22.495 14.444 21.814 C 16.089 21.133 17.494 19.979 18.483 18.499 Z M 17.444 2.184 C 18.536 2.636 19.528 3.299 20.364 4.135 C 21.2 4.971 21.863 5.963 22.315 7.055 C 23.062 8.858 21.418 10.499 19.466 10.499 H 18.5 C 16.015 10.499 14 8.484 14 5.999 V 5.033 C 14 3.081 15.641 1.437 17.444 2.184 Z" />
    </svg>
  );
}
