import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Essential102`
 *
 * - Category: `Essential`
 * - Animation preset: `star-twinkle`
 */
export function Essential102({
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
      <path d="M 12 18 C 12.694 18 13.75 17.639 14.832 17.167 C 16.201 16.57 16.886 16.271 17.565 15.58 C 17.976 15.163 18.42 14.485 18.638 13.942 C 18.683 13.831 18.722 13.72 18.756 13.607 M 5.114 6 C 5 6.675 5 7.558 5 9 V 10.3 C 5 11.897 5 12.797 5.241 13.597 C 5.276 13.714 5.316 13.828 5.362 13.942 C 5.58 14.485 6.024 15.163 6.434 15.58 C 7.114 16.271 7.798 16.57 9.167 17.167 C 10.25 17.639 11.306 18 12 18 M 12 18 V 22 M 16 22 H 8 M 18.756 13.607 C 19 12.804 19 11.904 19 10.3 V 9 C 19 7.558 19 6.675 18.886 6 C 18.853 5.804 18.81 5.625 18.755 5.455 C 18.261 3.933 17.067 2.739 15.545 2.245 C 14.792 2 13.861 2 12 2 C 10.139 2 9.208 2 8.455 2.245 C 6.933 2.739 5.739 3.933 5.245 5.455 C 5.189 5.625 5.147 5.804 5.114 6 M 5.114 6 H 5 H 4.231 C 1.242 6 -0.041 9.792 2.332 11.607 L 4.788 13.35 C 4.929 13.45 5.081 13.533 5.241 13.597 M 18.756 13.607 C 18.918 13.536 19.073 13.448 19.217 13.346 L 21.667 11.607 C 24.041 9.792 22.758 6 19.769 6 H 19 H 18.886" />
    </svg>
  );
}
