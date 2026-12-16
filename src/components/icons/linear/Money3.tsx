import React from "react";
import type { IconProps } from "../../../lib/types";

/**
 * Coin (`Money3`)
 *
 * - Category: `Money`
 * - Animation preset: `star-twinkle`
 * - Aliases: Money
 */
export function Money3({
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
      <path d="M 22 8.444 C 22 8.988 21.688 9.483 21.199 9.718 L 20.711 9.952 C 18.993 10.777 18.993 13.223 20.711 14.048 L 21.199 14.282 C 21.688 14.517 22 15.012 22 15.556 C 22 18.01 20.01 20 17.556 20 H 6.444 C 3.99 20 2 18.01 2 15.556 C 2 15.012 2.312 14.517 2.801 14.282 L 3.289 14.048 C 5.007 13.223 5.007 10.777 3.289 9.952 L 2.801 9.718 C 2.312 9.483 2 8.988 2 8.444 C 2 5.99 3.99 4 6.444 4 H 17.556 C 20.01 4 22 5.99 22 8.444 Z M 10.035 10.475 C 10.483 10.475 10.879 10.177 11.018 9.737 C 11.327 8.754 12.673 8.754 12.982 9.737 C 13.121 10.177 13.517 10.475 13.965 10.475 C 14.966 10.475 15.382 11.798 14.572 12.405 C 14.21 12.677 14.059 13.159 14.197 13.598 C 14.506 14.581 13.417 15.399 12.607 14.791 C 12.245 14.52 11.755 14.52 11.393 14.791 C 10.583 15.399 9.494 14.581 9.803 13.598 C 9.941 13.159 9.79 12.677 9.428 12.405 C 8.618 11.798 9.034 10.475 10.035 10.475 Z" />
    </svg>
  );
}
