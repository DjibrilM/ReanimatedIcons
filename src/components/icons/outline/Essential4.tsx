import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ShieldCross (`Essential4`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldClose
 */
export function Essential4({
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
      <path d="M 21.027 7.707 C 21.638 4.52 18.841 1.723 15.654 2.334 L 6.505 4.089 C 4.516 4.47 2.926 5.976 2.42 7.932 C 1.412 11.837 5.034 15.407 8.923 14.263 C 9.03 14.231 9.13 14.331 9.098 14.439 C 7.955 18.328 11.524 21.95 15.43 20.941 C 17.386 20.436 18.891 18.845 19.273 16.856 L 21.027 7.707 Z M 15.937 3.807 C 18.082 3.396 19.966 5.279 19.554 7.425 L 17.8 16.574 C 17.528 17.989 16.454 19.127 15.054 19.489 C 12.257 20.211 9.728 17.614 10.537 14.862 C 10.904 13.615 9.746 12.457 8.5 12.824 C 5.747 13.633 3.15 11.104 3.873 8.307 C 4.234 6.907 5.373 5.833 6.788 5.562 L 15.937 3.807 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
