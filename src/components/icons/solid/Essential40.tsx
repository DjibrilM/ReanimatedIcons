import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential40`
 *
 * - Category: `Essential`
 * - Animation preset: `mute-shake`
 */
export function Essential40({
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
      <path d="M 5.072 10 C 7.345 6.062 8.482 4.093 9.966 3.432 C 11.261 2.856 12.739 2.856 14.034 3.432 C 15.518 4.093 16.655 6.062 18.928 10 C 21.202 13.938 22.339 15.907 22.169 17.523 C 22.021 18.932 21.282 20.212 20.135 21.045 C 18.821 22 16.547 22 12 22 C 7.453 22 5.179 22 3.865 21.045 C 2.719 20.212 1.979 18.932 1.831 17.523 C 1.661 15.907 2.798 13.938 5.072 10 Z M 12 7.25 C 12.414 7.25 12.75 7.586 12.75 8 V 14 C 12.75 14.414 12.414 14.75 12 14.75 C 11.586 14.75 11.25 14.414 11.25 14 V 8 C 11.25 7.586 11.586 7.25 12 7.25 Z M 12 18 C 12.552 18 13 17.552 13 17 C 13 16.448 12.552 16 12 16 C 11.448 16 11 16.448 11 17 C 11 17.552 11.448 18 12 18 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
