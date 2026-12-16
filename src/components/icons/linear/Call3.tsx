import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * CallOutgoing (`Call3`)
 *
 * - Category: `Call`
 * - Animation preset: `call-ring`
 */
export function Call3({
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
      <path d="M 19.364 10.142 V 9.576 C 19.364 9.492 19.364 9.449 19.363 9.414 C 19.325 6.708 17.141 4.525 14.436 4.486 C 14.4 4.485 14.357 4.485 14.273 4.485 H 13.707 M 9.778 8.173 C 9.325 9.213 9.554 10.424 10.356 11.226 L 12.753 13.623 C 13.555 14.425 14.766 14.654 15.806 14.201 C 16.846 13.748 18.057 13.977 18.859 14.779 L 20.317 16.238 C 20.388 16.308 20.423 16.344 20.452 16.375 C 21.155 17.14 21.155 18.316 20.452 19.081 C 20.423 19.112 20.388 19.148 20.317 19.218 L 19.431 20.105 C 18.709 20.826 17.669 21.129 16.672 20.908 C 9.882 19.399 4.58 14.097 3.071 7.307 C 2.85 6.311 3.153 5.27 3.875 4.548 L 4.761 3.662 C 4.831 3.591 4.867 3.556 4.898 3.527 C 5.663 2.824 6.839 2.824 7.604 3.527 C 7.635 3.556 7.671 3.591 7.741 3.662 L 9.2 5.12 C 10.002 5.922 10.231 7.133 9.778 8.173 Z" />
    </svg>
  );
}
