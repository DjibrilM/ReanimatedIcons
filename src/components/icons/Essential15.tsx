"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential15.css";

/**
 * BellSilent (`Essential15`)
 *
 * - Category: `Essential`
 * - Animation preset: `bell`
 * - Aliases: NotificationSilent
 */
export const Essential15 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential15(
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
        <path d="M 11.1 2.25 C 7.704 2.25 5.077 5.226 5.498 8.595 L 5.578 9.23 C 5.694 10.159 5.355 11.087 4.667 11.722 C 3.241 13.038 2.845 15.131 3.691 16.877 L 3.795 17.09 C 4.541 18.628 6.056 19.635 7.747 19.741 L 7.935 20.064 C 8.948 21.8 10.526 22.75 12.183 22.75 C 13.84 22.75 15.418 21.8 16.431 20.064 L 16.622 19.736 C 18.043 19.624 19.338 18.851 20.111 17.637 C 21.293 15.78 20.98 13.343 19.367 11.845 L 19.323 11.804 C 19.126 11.622 18.956 11.417 18.815 11.196 C 18.592 10.847 18.128 10.745 17.779 10.968 C 17.43 11.191 17.328 11.655 17.551 12.004 C 17.76 12.331 18.012 12.633 18.302 12.903 L 18.346 12.944 C 19.429 13.95 19.639 15.585 18.846 16.832 C 18.284 17.715 17.309 18.25 16.262 18.25 H 16.197 C 16.195 18.25 16.192 18.25 16.189 18.25 C 16.183 18.25 16.176 18.25 16.17 18.25 H 8.196 C 8.187 18.25 8.178 18.25 8.169 18.25 H 8.041 C 6.808 18.25 5.683 17.545 5.144 16.435 L 5.041 16.222 C 4.483 15.072 4.744 13.692 5.684 12.824 C 6.728 11.861 7.242 10.453 7.066 9.044 L 6.987 8.409 C 6.678 5.935 8.607 3.75 11.1 3.75 H 12.803 C 13.921 3.75 14.924 4.188 15.666 4.895 C 15.965 5.181 16.44 5.169 16.726 4.87 C 17.012 4.57 17.001 4.095 16.701 3.809 C 15.693 2.848 14.324 2.25 12.803 2.25 H 11.1 Z M 12.183 21.25 C 11.262 21.25 10.279 20.788 9.52 19.75 H 14.846 C 14.087 20.788 13.104 21.25 12.183 21.25 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 19.183 8 C 19.183 9.105 18.288 10 17.183 10 C 16.079 10 15.183 9.105 15.183 8 C 15.183 6.895 16.079 6 17.183 6 C 18.288 6 19.183 6.895 19.183 8 Z" />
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
        <path d="M 19.183 8 C 19.183 9.105 18.288 10 17.183 10 C 16.079 10 15.183 9.105 15.183 8 C 15.183 6.895 16.079 6 17.183 6 C 18.288 6 19.183 6.895 19.183 8 Z" className="ri-part ri-part-1" />
        <path d="M 11.1 2.25 C 7.704 2.25 5.077 5.226 5.498 8.595 L 5.578 9.23 C 5.694 10.159 5.355 11.087 4.667 11.722 C 3.241 13.038 2.845 15.131 3.691 16.877 L 3.795 17.09 C 4.541 18.628 6.056 19.636 7.747 19.741 L 7.936 20.064 C 8.948 21.8 10.526 22.75 12.183 22.75 C 13.84 22.75 15.418 21.8 16.431 20.064 L 16.622 19.736 C 18.043 19.623 19.338 18.851 20.111 17.637 C 21.293 15.78 20.98 13.343 19.367 11.845 L 19.323 11.804 C 18.957 11.464 18.682 11.047 18.514 10.59 C 18.07 10.851 17.552 11 17 11 C 15.343 11 14 9.657 14 8 C 14 6.343 15.343 5 17 5 C 17.242 5 17.477 5.029 17.702 5.083 C 16.732 3.401 14.916 2.25 12.803 2.25 H 11.1 Z M 12.183 21.25 C 11.262 21.25 10.279 20.788 9.52 19.75 H 14.847 C 14.087 20.788 13.105 21.25 12.183 21.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential15.displayName = "Essential15";
