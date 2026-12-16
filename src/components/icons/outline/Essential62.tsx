import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential62`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export function Essential62({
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
      <path d="M 6.472 1.25 C 4.14 1.25 2.25 3.14 2.25 5.472 C 2.25 6.656 2.747 7.785 3.619 8.585 L 6.872 11.567 C 7.75 12.372 8.25 13.508 8.25 14.7 V 19 C 8.25 20.862 10.362 21.937 11.867 20.842 L 13.809 19.43 C 14.714 18.772 15.25 17.719 15.25 16.6 V 14.819 C 15.25 13.569 15.8 12.382 16.755 11.575 L 20.275 8.596 C 21.211 7.804 21.75 6.641 21.75 5.416 C 21.75 3.115 19.885 1.25 17.584 1.25 H 6.472 Z M 3.75 5.472 C 3.75 3.969 4.969 2.75 6.472 2.75 H 17.584 C 19.056 2.75 20.25 3.944 20.25 5.416 C 20.25 6.2 19.905 6.944 19.306 7.451 L 15.786 10.43 C 14.495 11.522 13.75 13.128 13.75 14.819 V 16.6 C 13.75 17.24 13.444 17.841 12.926 18.217 L 10.985 19.629 C 10.471 20.003 9.75 19.636 9.75 19 V 14.7 C 9.75 13.088 9.074 11.55 7.885 10.461 L 4.633 7.479 C 4.07 6.964 3.75 6.236 3.75 5.472 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
