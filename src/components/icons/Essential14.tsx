"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential14.css";

/**
 * BellFavorite (`Essential14`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationFavorite
 */
export const Essential14 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential14(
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
        <path d="M 11.1 2.25 C 7.704 2.25 5.077 5.226 5.498 8.595 L 5.578 9.23 C 5.694 10.159 5.355 11.087 4.667 11.722 C 3.241 13.038 2.845 15.131 3.691 16.877 L 3.795 17.09 C 4.541 18.628 6.056 19.636 7.747 19.741 L 7.936 20.064 C 8.948 21.8 10.526 22.75 12.183 22.75 C 13.84 22.75 15.418 21.8 16.431 20.064 L 16.622 19.736 C 18.043 19.623 19.338 18.851 20.111 17.637 C 21.293 15.78 20.98 13.343 19.367 11.845 L 19.323 11.804 C 18.584 11.118 18.221 10.119 18.346 9.119 L 18.41 8.602 C 18.832 5.229 16.202 2.25 12.803 2.25 H 11.1 Z M 8.169 18.25 C 8.178 18.25 8.187 18.25 8.196 18.25 H 16.171 C 16.18 18.25 16.189 18.25 16.198 18.25 H 16.262 C 17.309 18.25 18.284 17.715 18.846 16.832 C 19.639 15.585 19.429 13.95 18.346 12.944 L 18.302 12.903 C 17.21 11.889 16.673 10.412 16.857 8.933 L 16.922 8.416 C 17.232 5.938 15.3 3.75 12.803 3.75 H 11.1 C 8.607 3.75 6.678 5.935 6.987 8.409 L 7.066 9.044 C 7.242 10.453 6.728 11.861 5.684 12.824 C 4.744 13.692 4.483 15.072 5.041 16.222 L 5.144 16.435 C 5.683 17.545 6.808 18.25 8.041 18.25 H 8.169 Z M 12.183 21.25 C 11.262 21.25 10.279 20.788 9.52 19.75 H 14.847 C 14.087 20.788 13.105 21.25 12.183 21.25 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 5.498 8.595 C 5.077 5.226 7.704 2.25 11.1 2.25 H 12.803 C 16.202 2.25 18.832 5.229 18.41 8.602 L 18.346 9.119 C 18.221 10.119 18.584 11.118 19.323 11.804 L 19.367 11.845 C 20.98 13.343 21.293 15.78 20.111 17.637 C 19.338 18.851 18.043 19.623 16.622 19.736 L 16.431 20.064 C 15.418 21.8 13.84 22.75 12.183 22.75 C 10.526 22.75 8.948 21.8 7.936 20.064 L 7.747 19.741 C 6.056 19.636 4.541 18.628 3.795 17.09 L 3.691 16.877 C 2.845 15.131 3.241 13.038 4.667 11.722 C 5.355 11.087 5.694 10.159 5.578 9.23 L 5.498 8.595 Z M 9.52 19.75 C 10.279 20.788 11.262 21.25 12.183 21.25 C 13.105 21.25 14.087 20.788 14.847 19.75 H 9.52 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential14.displayName = "Essential14";
