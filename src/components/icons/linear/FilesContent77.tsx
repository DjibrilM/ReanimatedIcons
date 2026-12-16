import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent77`
 *
 * - Category: `FilesContent`
 * - Animation preset: `text-type`
 */
export function FilesContent77({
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
      <path d="M 10.41 6.715 C 11.353 5.082 11.824 4.266 12.624 4.051 C 13.425 3.837 14.241 4.308 15.874 5.251 C 17.507 6.194 18.323 6.665 18.538 7.465 C 18.752 8.266 18.281 9.082 17.338 10.715 L 13.54 17.294 C 13.192 17.896 13.019 18.197 12.76 18.419 C 12.502 18.641 12.178 18.767 11.531 19.02 C 9.382 19.86 8.307 20.279 7.475 19.799 C 6.642 19.318 6.469 18.178 6.121 15.896 C 6.017 15.21 5.964 14.866 6.027 14.531 C 6.09 14.197 6.264 13.896 6.611 13.294 L 10.41 6.715 Z M 17.338 10.715 L 10.41 6.715" />
    </svg>
  );
}
