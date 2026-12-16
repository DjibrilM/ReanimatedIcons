"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows41.css";

/**
 * `Arrows41`
 *
 * - Category: `Arrows`
 * - Animation preset: `swap-horizontal`
 */
export const Arrows41 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows41(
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
        <path d="M 8.728 4.533 C 9.022 4.241 9.024 3.766 8.733 3.472 C 8.441 3.178 7.966 3.176 7.672 3.467 L 6.231 4.896 C 5.695 5.427 5.247 5.87 4.929 6.267 C 4.594 6.684 4.34 7.121 4.272 7.655 C 4.189 8.305 4.728 8.75 5.251 8.75 H 19 C 19.414 8.75 19.75 8.414 19.75 8 C 19.75 7.586 19.414 7.25 19 7.25 H 6.064 C 6.075 7.236 6.086 7.221 6.098 7.206 C 6.357 6.884 6.743 6.5 7.317 5.931 L 8.728 4.533 Z" />
        <path d="M 5 15.25 C 4.586 15.25 4.25 15.586 4.25 16 C 4.25 16.414 4.586 16.75 5 16.75 H 18.137 C 18.125 16.764 18.114 16.779 18.102 16.794 C 17.843 17.116 17.458 17.5 16.883 18.069 L 15.472 19.467 C 15.178 19.759 15.176 20.234 15.468 20.528 C 15.759 20.822 16.234 20.824 16.528 20.533 L 17.969 19.104 C 18.506 18.573 18.953 18.13 19.272 17.733 C 19.606 17.316 19.86 16.879 19.928 16.345 C 19.931 16.322 19.934 16.299 19.936 16.276 C 19.998 15.673 19.502 15.25 19 15.25 H 5 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-swap-horizontal" : "ri-hidden")}
        >
        <path d="M 8.728 4.533 C 9.022 4.241 9.024 3.766 8.733 3.472 C 8.441 3.178 7.966 3.176 7.672 3.467 L 6.231 4.896 C 5.695 5.427 5.247 5.87 4.929 6.267 C 4.594 6.684 4.34 7.121 4.272 7.655 C 4.189 8.305 4.728 8.75 5.251 8.75 H 19 C 19.414 8.75 19.75 8.414 19.75 8 C 19.75 7.586 19.414 7.25 19 7.25 H 6.064 C 6.075 7.236 6.086 7.221 6.098 7.206 C 6.357 6.884 6.743 6.5 7.317 5.931 L 8.728 4.533 Z" className="ri-part ri-part-1" />
        <path d="M 5 15.25 C 4.586 15.25 4.25 15.586 4.25 16 C 4.25 16.414 4.586 16.75 5 16.75 H 18.137 C 18.125 16.764 18.114 16.779 18.102 16.794 C 17.843 17.116 17.458 17.5 16.883 18.069 L 15.472 19.467 C 15.178 19.759 15.176 20.234 15.468 20.528 C 15.759 20.822 16.234 20.824 16.528 20.533 L 17.969 19.104 C 18.506 18.573 18.953 18.13 19.272 17.733 C 19.606 17.316 19.86 16.879 19.928 16.345 C 19.931 16.322 19.934 16.299 19.936 16.276 C 19.998 15.673 19.502 15.25 19 15.25 H 5 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Arrows41.displayName = "Arrows41";
