"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential12.css";

/**
 * Bell (`Essential12`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: Notification
 */
export const Essential12 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential12(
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
        <path d="M 11.1 0.25 C 7.704 0.25 5.077 3.226 5.498 6.595 L 5.578 7.23 C 5.694 8.159 5.355 9.087 4.666 9.722 C 3.241 11.038 2.845 13.131 3.691 14.877 L 3.795 15.09 C 4.584 16.717 6.233 17.75 8.041 17.75 H 16.262 C 17.822 17.75 19.274 16.953 20.111 15.637 C 21.293 13.78 20.98 11.343 19.367 9.845 L 19.323 9.804 C 18.584 9.118 18.221 8.119 18.346 7.119 L 18.41 6.602 C 18.832 3.229 16.202 0.25 12.803 0.25 H 11.1 Z M 6.987 6.409 C 6.678 3.935 8.607 1.75 11.1 1.75 H 12.803 C 15.3 1.75 17.232 3.938 16.922 6.416 L 16.857 6.933 C 16.672 8.412 17.21 9.889 18.302 10.903 L 18.346 10.944 C 19.429 11.95 19.639 13.585 18.846 14.832 C 18.284 15.715 17.309 16.25 16.262 16.25 H 8.041 C 6.808 16.25 5.683 15.545 5.144 14.435 L 5.041 14.222 C 4.483 13.072 4.744 11.692 5.684 10.824 C 6.728 9.861 7.242 8.453 7.066 7.044 L 6.987 6.409 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9.783 19.55 C 9.535 19.219 9.065 19.151 8.733 19.4 C 8.402 19.649 8.335 20.119 8.583 20.45 L 8.883 20.85 C 10.533 23.05 13.833 23.05 15.483 20.85 L 15.783 20.45 C 16.032 20.119 15.965 19.649 15.633 19.4 C 15.302 19.151 14.832 19.219 14.583 19.55 L 14.283 19.95 C 13.233 21.35 11.133 21.35 10.083 19.95 L 9.783 19.55 Z" />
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
        <path d="M 11.1 0.25 C 7.704 0.25 5.077 3.226 5.498 6.595 L 5.578 7.23 C 5.694 8.159 5.355 9.087 4.666 9.722 C 3.241 11.038 2.845 13.131 3.691 14.877 L 3.795 15.09 C 4.584 16.717 6.233 17.75 8.041 17.75 H 16.262 C 17.822 17.75 19.274 16.953 20.111 15.637 C 21.293 13.78 20.98 11.343 19.367 9.845 L 19.323 9.804 C 18.584 9.118 18.221 8.119 18.346 7.119 L 18.41 6.602 C 18.832 3.229 16.202 0.25 12.803 0.25 H 11.1 Z" className="ri-part ri-part-1" />
        <path d="M 9.783 19.55 C 9.535 19.219 9.065 19.151 8.733 19.4 C 8.402 19.649 8.335 20.119 8.583 20.45 L 8.883 20.85 C 10.533 23.05 13.833 23.05 15.483 20.85 L 15.783 20.45 C 16.032 20.119 15.965 19.649 15.633 19.4 C 15.302 19.151 14.832 19.219 14.583 19.55 L 14.283 19.95 C 13.233 21.35 11.133 21.35 10.083 19.95 L 9.783 19.55 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential12.displayName = "Essential12";
