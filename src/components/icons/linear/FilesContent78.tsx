import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent78`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export function FilesContent78({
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
      <path d="M 8.41 6.715 C 9.353 5.082 9.824 4.266 10.624 4.051 C 11.424 3.837 12.241 4.308 13.874 5.251 C 15.507 6.194 16.323 6.665 16.538 7.465 C 16.752 8.266 16.281 9.082 15.338 10.715 L 11.54 17.294 C 11.192 17.896 11.019 18.197 10.76 18.419 C 10.502 18.641 10.178 18.767 9.531 19.02 C 7.382 19.86 6.307 20.279 5.475 19.799 C 4.642 19.318 4.469 18.178 4.121 15.896 C 4.017 15.21 3.964 14.866 4.027 14.531 C 4.09 14.197 4.264 13.896 4.612 13.294 L 8.41 6.715 Z M 15.338 10.715 L 8.41 6.715 M 19.41 20.251 H 13.41" />
    </svg>
  );
}
