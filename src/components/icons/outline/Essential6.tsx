import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * ShieldSearch (`Essential6`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 */
export function Essential6({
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
      <path d="M 7.707 2.334 C 4.52 1.723 1.723 4.521 2.334 7.707 L 4.089 16.856 C 4.47 18.845 5.976 20.436 7.932 20.941 C 11.837 21.95 15.407 18.328 14.263 14.439 C 14.231 14.331 14.331 14.231 14.439 14.263 C 18.328 15.407 21.95 11.837 20.941 7.932 C 20.436 5.975 18.845 4.47 16.856 4.089 L 7.707 2.334 Z M 3.807 7.425 C 3.396 5.279 5.279 3.396 7.425 3.807 L 16.574 5.562 C 17.989 5.833 19.127 6.907 19.489 8.307 C 20.211 11.104 17.614 13.633 14.862 12.824 C 13.615 12.457 12.457 13.615 12.824 14.862 C 13.633 17.614 11.104 20.211 8.307 19.489 C 6.907 19.127 5.833 17.988 5.562 16.574 L 3.807 7.425 Z" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}
