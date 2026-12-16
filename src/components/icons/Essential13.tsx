"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential13.css";

/**
 * BellDot (`Essential13`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationDot
 */
export const Essential13 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential13(
    {
      active = false,
      replayKey = 0,
      size = 24,
      color,
      inactiveColor,
      fromColor,
      toColor,
      className,
    },
    ref
  ) {
    const { isActive, keyCount, resolvedFromColor, resolvedToColor } =
      useMotionIconControl(ref, {
        active,
        replayKey,
        fromColor: fromColor ?? inactiveColor ?? "var(--ri-from-color, #8E8E93)",
        toColor: toColor ?? color ?? "var(--ri-to-color, var(--accent, #181818))",
      });
    return (
      <span
        className={cn("ri-icon", className)}
        style={{ width: size, height: size }}
      >
        <svg
          key={`out-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedFromColor }}
          className={cn("ri-layer", isActive ? "ri-hidden" : "ri-visible")}
        >
        <path d="M 11.1 0.25 C 7.704 0.25 5.077 3.226 5.498 6.595 L 5.578 7.23 C 5.694 8.159 5.355 9.087 4.667 9.722 C 3.241 11.038 2.845 13.131 3.691 14.877 L 3.795 15.09 C 4.584 16.717 6.233 17.75 8.041 17.75 H 16.262 C 17.822 17.75 19.274 16.953 20.111 15.637 C 21.293 13.78 20.98 11.343 19.367 9.845 L 19.323 9.804 C 18.989 9.494 18.732 9.121 18.562 8.712 C 18.493 8.545 18.438 8.372 18.398 8.195 C 18.307 7.791 17.906 7.537 17.502 7.628 C 17.097 7.719 16.844 8.12 16.934 8.524 C 16.993 8.786 17.075 9.041 17.177 9.288 C 17.429 9.893 17.809 10.445 18.302 10.903 L 18.346 10.944 C 19.429 11.95 19.639 13.585 18.846 14.832 C 18.284 15.715 17.309 16.25 16.262 16.25 H 8.041 C 6.808 16.25 5.683 15.545 5.144 14.435 L 5.041 14.222 C 4.483 13.072 4.744 11.692 5.684 10.824 C 6.728 9.861 7.242 8.453 7.066 7.044 L 6.987 6.409 C 6.678 3.935 8.607 1.75 11.1 1.75 H 12.803 C 13.54 1.75 14.225 1.94 14.818 2.27 C 15.18 2.472 15.637 2.342 15.838 1.98 C 16.04 1.618 15.91 1.161 15.548 0.96 C 14.737 0.508 13.802 0.25 12.803 0.25 H 11.1 Z" />
        <path d="M 9.783 19.55 C 9.535 19.219 9.065 19.151 8.733 19.4 C 8.402 19.649 8.335 20.119 8.583 20.45 L 8.883 20.85 C 10.533 23.05 13.833 23.05 15.483 20.85 L 15.783 20.45 C 16.032 20.119 15.965 19.649 15.633 19.4 C 15.302 19.151 14.832 19.219 14.583 19.55 L 14.283 19.95 C 13.233 21.35 11.133 21.35 10.083 19.95 L 9.783 19.55 Z" />
        <path d="M 19.183 5 C 19.183 6.105 18.288 7 17.183 7 C 16.079 7 15.183 6.105 15.183 5 C 15.183 3.895 16.079 3 17.183 3 C 18.288 3 19.183 3.895 19.183 5 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-bell" : "ri-hidden")}
        >
        <path d="M 5.498 6.595 C 5.077 3.226 7.704 0.25 11.1 0.25 H 12.803 C 14.424 0.25 15.87 0.927 16.893 2.002 C 15.286 2.058 14 3.379 14 5 C 14 6.657 15.343 8 17 8 C 17.476 8 17.927 7.889 18.327 7.691 C 18.374 8.49 18.726 9.25 19.323 9.804 L 19.367 9.845 C 20.98 11.343 21.293 13.78 20.111 15.637 C 19.274 16.953 17.822 17.75 16.262 17.75 H 8.041 C 6.233 17.75 4.584 16.717 3.795 15.09 L 3.691 14.877 C 2.845 13.131 3.241 11.038 4.667 9.722 C 5.355 9.087 5.694 8.159 5.578 7.23 L 5.498 6.595 Z" className="ri-part ri-part-1" />
        <path d="M 8.733 19.4 C 9.065 19.151 9.535 19.219 9.783 19.55 L 10.083 19.95 C 11.133 21.35 13.233 21.35 14.283 19.95 L 14.583 19.55 C 14.832 19.219 15.302 19.151 15.633 19.4 C 15.965 19.649 16.032 20.119 15.783 20.45 L 15.483 20.85 C 13.833 23.05 10.533 23.05 8.883 20.85 L 8.583 20.45 C 8.335 20.119 8.402 19.649 8.733 19.4 Z" className="ri-part ri-part-2" />
        <path d="M 19.183 5 C 19.183 6.105 18.288 7 17.183 7 C 16.079 7 15.183 6.105 15.183 5 C 15.183 3.895 16.079 3 17.183 3 C 18.288 3 19.183 3.895 19.183 5 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
Essential13.displayName = "Essential13";
