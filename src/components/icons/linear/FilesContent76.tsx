import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `FilesContent76`
 *
 * - Category: `FilesContent`
 * - Animation preset: `text-type`
 */
export function FilesContent76({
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
      <path d="M 9 3.179 C 6.536 3.208 5.118 3.359 4.061 4.126 C 3.637 4.435 3.263 4.808 2.955 5.232 C 2 6.547 2 8.422 2 12.171 C 2 15.921 2 17.796 2.955 19.11 C 3.263 19.535 3.637 19.908 4.061 20.216 C 5.375 21.171 7.25 21.171 11 21.171 C 14.75 21.171 16.625 21.171 17.939 20.216 C 18.363 19.908 18.737 19.535 19.045 19.11 C 19.813 18.054 19.963 16.635 19.993 14.171 M 19.556 9.657 L 14.184 15.029 C 13.693 15.52 13.447 15.766 13.14 15.913 C 12.833 16.061 12.488 16.099 11.798 16.176 C 9.504 16.431 8.357 16.558 7.678 15.878 C 6.998 15.199 7.125 14.052 7.38 11.759 C 7.457 11.068 7.495 10.723 7.643 10.416 C 7.79 10.109 8.036 9.863 8.527 9.372 L 13.899 4 M 19.556 9.657 C 20.889 8.324 21.556 7.657 21.556 6.828 C 21.556 6 20.889 5.333 19.556 4 C 18.223 2.667 17.556 2 16.728 2 C 15.899 2 15.233 2.667 13.899 4 M 19.556 9.657 L 13.899 4" />
    </svg>
  );
}
