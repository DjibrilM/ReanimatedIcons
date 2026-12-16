"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential2.css";

/**
 * Shield (`Essential2`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 */
export const Essential2 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential2(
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
          className={cn("ri-layer", isActive ? "ri-outline-side-drain" : "ri-visible")}
        >
        <path d="M 15.799 2.264 C 13.978 -0.421 10.022 -0.421 8.201 2.264 L 2.972 9.974 C 1.835 11.65 1.775 13.839 2.801 15.58 C 4.849 19.055 9.934 19.018 11.876 15.459 C 11.929 15.361 12.07 15.361 12.124 15.459 C 14.065 19.018 19.151 19.055 21.199 15.58 C 22.225 13.839 22.165 11.65 21.028 9.974 L 15.799 2.264 Z M 9.442 3.106 C 10.668 1.298 13.332 1.298 14.558 3.106 L 19.786 10.816 C 20.595 12.008 20.641 13.573 19.907 14.818 C 18.44 17.307 14.815 17.259 13.441 14.741 C 12.819 13.6 11.181 13.6 10.559 14.741 C 9.185 17.259 5.56 17.307 4.093 14.818 C 3.359 13.573 3.405 12.008 4.213 10.816 L 9.442 3.106 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12.75 18.998 C 12.75 18.584 12.414 18.248 12 18.248 C 11.586 18.248 11.25 18.584 11.25 18.998 V 20.998 C 11.25 21.412 11.586 21.748 12 21.748 C 12.414 21.748 12.75 21.412 12.75 20.998 V 18.998 Z" />
        <path d="M 9.75 20.998 C 9.75 20.584 9.414 20.248 9 20.248 C 8.586 20.248 8.25 20.584 8.25 20.998 L 8.25 22.998 C 8.25 23.412 8.586 23.748 9 23.748 C 9.414 23.748 9.75 23.412 9.75 22.998 L 9.75 20.998 Z" />
        <path d="M 15.75 20.998 C 15.75 20.584 15.414 20.248 15 20.248 C 14.586 20.248 14.25 20.584 14.25 20.998 V 22.998 C 14.25 23.412 14.586 23.748 15 23.748 C 15.414 23.748 15.75 23.412 15.75 22.998 V 20.998 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-rocket-launch" : "ri-hidden")}
        >
        <path d="M 15.799 2.264 C 13.978 -0.421 10.022 -0.421 8.201 2.264 L 2.972 9.974 C 1.835 11.65 1.775 13.839 2.801 15.58 C 4.849 19.055 9.934 19.018 11.876 15.459 C 11.929 15.361 12.07 15.361 12.124 15.459 C 14.065 19.018 19.151 19.055 21.199 15.58 C 22.225 13.839 22.165 11.65 21.028 9.974 L 15.799 2.264 Z" className="ri-part ri-part-1" />
        <path d="M 12.75 18.998 C 12.75 18.584 12.414 18.248 12 18.248 C 11.586 18.248 11.25 18.584 11.25 18.998 V 20.998 C 11.25 21.412 11.586 21.748 12 21.748 C 12.414 21.748 12.75 21.412 12.75 20.998 V 18.998 Z" className="ri-part ri-part-2" />
        <path d="M 9 20.248 C 9.414 20.248 9.75 20.584 9.75 20.998 L 9.75 22.998 C 9.75 23.412 9.414 23.748 9 23.748 C 8.586 23.748 8.25 23.412 8.25 22.998 L 8.25 20.998 C 8.25 20.584 8.586 20.248 9 20.248 Z" className="ri-part ri-part-3" />
        <path d="M 15.75 20.998 C 15.75 20.584 15.414 20.248 15 20.248 C 14.586 20.248 14.25 20.584 14.25 20.998 V 22.998 C 14.25 23.412 14.586 23.748 15 23.748 C 15.414 23.748 15.75 23.412 15.75 22.998 V 20.998 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
Essential2.displayName = "Essential2";
