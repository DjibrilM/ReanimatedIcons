import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * `Multimedia16`
 *
 * - Category: `Multimedia`
 * - Animation preset: `fast-forward`
 */
export function Multimedia16({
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
      <path d="M 23 12 C 23 14.679 23 16.018 22.447 16.792 C 21.965 17.468 21.224 17.903 20.408 17.99 C 19.472 18.09 18.333 17.421 16.053 16.081 C 13.773 14.742 12.633 14.072 12.25 13.198 C 11.917 12.435 11.917 11.565 12.25 10.802 C 12.633 9.928 13.773 9.258 16.053 7.919 C 18.333 6.579 19.472 5.91 20.408 6.01 C 21.224 6.097 21.965 6.532 22.447 7.208 C 23 7.982 23 9.321 23 12 Z M 12 12 C 12 14.679 12 16.018 11.447 16.792 C 10.965 17.468 10.224 17.903 9.408 17.99 C 8.472 18.09 7.333 17.421 5.053 16.081 C 2.773 14.742 1.633 14.072 1.25 13.198 C 0.917 12.435 0.917 11.565 1.25 10.802 C 1.633 9.928 2.773 9.258 5.053 7.919 C 7.333 6.579 8.472 5.91 9.408 6.01 C 10.224 6.097 10.965 6.532 11.447 7.208 C 12 7.982 12 9.321 12 12 Z" />
    </svg>
  );
}
