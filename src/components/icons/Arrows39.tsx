"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows39.css";

/**
 * `Arrows39`
 *
 * - Category: `Arrows`
 * - Animation preset: `stroke-draw`
 */
export const Arrows39 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows39(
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
        <path d="M 7.728 5.533 C 8.022 5.241 8.024 4.766 7.733 4.472 C 7.441 4.178 6.966 4.176 6.672 4.467 L 5.231 5.896 C 4.695 6.427 4.248 6.87 3.929 7.267 C 3.594 7.684 3.34 8.121 3.272 8.655 C 3.257 8.769 3.25 8.885 3.25 9 C 3.25 9.115 3.257 9.231 3.272 9.345 C 3.34 9.879 3.594 10.316 3.929 10.733 C 4.248 11.13 4.695 11.573 5.231 12.104 L 6.672 13.533 C 6.966 13.824 7.441 13.822 7.733 13.528 C 8.024 13.234 8.022 12.759 7.728 12.467 L 6.318 11.069 C 5.743 10.5 5.357 10.116 5.098 9.794 C 5.086 9.779 5.075 9.764 5.064 9.75 H 14 C 16.347 9.75 18.25 11.653 18.25 14 C 18.25 16.347 16.347 18.25 14 18.25 H 6 C 5.586 18.25 5.25 18.586 5.25 19 C 5.25 19.414 5.586 19.75 6 19.75 H 14 C 17.176 19.75 19.75 17.176 19.75 14 C 19.75 10.824 17.176 8.25 14 8.25 H 5.064 C 5.075 8.236 5.086 8.221 5.098 8.206 C 5.357 7.884 5.743 7.5 6.318 6.931 L 7.728 5.533 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-stroke-draw" : "ri-hidden")}
        >
        <path d="M 6 19 H 14 C 16.761 19 19 16.761 19 14 C 19 11.239 16.761 9 14 9 H 5 L 4 9 M 7.2 13 L 5.79 11.602 C 4.665 10.487 4.103 9.93 4.016 9.251 C 4.005 9.167 4 9.084 4 9 M 7.2 5 L 5.79 6.398 L 5.79 6.398 C 4.665 7.513 4.103 8.07 4.016 8.749 C 4.005 8.833 4 8.916 4 9" pathLength={100} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className="ri-stroke-draw-path" />
        </svg>
      </span>
    );
  }
);
Arrows39.displayName = "Arrows39";
