import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * BellSilent (`Essential15`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationSilent
 */
export function Essential15({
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
      <path d="M 19.183 8 C 19.183 9.105 18.288 10 17.183 10 C 16.079 10 15.183 9.105 15.183 8 C 15.183 6.895 16.079 6 17.183 6 C 18.288 6 19.183 6.895 19.183 8 Z" />
      <path d="M 11.1 2.25 C 7.704 2.25 5.077 5.226 5.498 8.595 L 5.578 9.23 C 5.694 10.159 5.355 11.087 4.667 11.722 C 3.241 13.038 2.845 15.131 3.691 16.877 L 3.795 17.09 C 4.541 18.628 6.056 19.636 7.747 19.741 L 7.936 20.064 C 8.948 21.8 10.526 22.75 12.183 22.75 C 13.84 22.75 15.418 21.8 16.431 20.064 L 16.622 19.736 C 18.043 19.623 19.338 18.851 20.111 17.637 C 21.293 15.78 20.98 13.343 19.367 11.845 L 19.323 11.804 C 18.957 11.464 18.682 11.047 18.514 10.59 C 18.07 10.851 17.552 11 17 11 C 15.343 11 14 9.657 14 8 C 14 6.343 15.343 5 17 5 C 17.242 5 17.477 5.029 17.702 5.083 C 16.732 3.401 14.916 2.25 12.803 2.25 H 11.1 Z M 12.183 21.25 C 11.262 21.25 10.279 20.788 9.52 19.75 H 14.847 C 14.087 20.788 13.105 21.25 12.183 21.25 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
