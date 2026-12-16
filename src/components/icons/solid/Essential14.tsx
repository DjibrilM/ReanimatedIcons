import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * BellFavorite (`Essential14`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationFavorite
 */
export function Essential14({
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
      <path d="M 5.498 8.595 C 5.077 5.226 7.704 2.25 11.1 2.25 H 12.803 C 16.202 2.25 18.832 5.229 18.41 8.602 L 18.346 9.119 C 18.221 10.119 18.584 11.118 19.323 11.804 L 19.367 11.845 C 20.98 13.343 21.293 15.78 20.111 17.637 C 19.338 18.851 18.043 19.623 16.622 19.736 L 16.431 20.064 C 15.418 21.8 13.84 22.75 12.183 22.75 C 10.526 22.75 8.948 21.8 7.936 20.064 L 7.747 19.741 C 6.056 19.636 4.541 18.628 3.795 17.09 L 3.691 16.877 C 2.845 15.131 3.241 13.038 4.667 11.722 C 5.355 11.087 5.694 10.159 5.578 9.23 L 5.498 8.595 Z M 9.52 19.75 C 10.279 20.788 11.262 21.25 12.183 21.25 C 13.105 21.25 14.087 20.788 14.847 19.75 H 9.52 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
