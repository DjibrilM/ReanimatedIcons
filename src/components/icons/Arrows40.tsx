"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows40.css";

/**
 * `Arrows40`
 *
 * - Category: `Arrows`
 * - Animation preset: `stroke-draw`
 */
export const Arrows40 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows40(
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
        <path d="M 16.942 4.467 C 16.648 4.176 16.173 4.178 15.881 4.472 C 15.59 4.766 15.592 5.241 15.886 5.533 L 17.296 6.931 C 17.871 7.5 18.257 7.884 18.516 8.206 C 18.519 8.21 18.522 8.214 18.525 8.218 C 18.533 8.229 18.542 8.239 18.55 8.25 H 10 C 6.824 8.25 4.25 10.824 4.25 14 C 4.25 17.176 6.824 19.75 10 19.75 H 18 C 18.414 19.75 18.75 19.414 18.75 19 C 18.75 18.586 18.414 18.25 18 18.25 H 10 C 7.653 18.25 5.75 16.347 5.75 14 C 5.75 11.653 7.653 9.75 10 9.75 H 18.55 C 18.539 9.764 18.528 9.779 18.516 9.794 C 18.257 10.116 17.871 10.5 17.296 11.069 L 15.886 12.467 C 15.592 12.759 15.59 13.234 15.881 13.528 C 16.173 13.822 16.648 13.824 16.942 13.533 L 18.383 12.104 C 18.919 11.573 19.367 11.13 19.685 10.733 C 20.02 10.316 20.274 9.879 20.342 9.345 C 20.357 9.231 20.364 9.115 20.364 9 C 20.364 8.885 20.357 8.769 20.342 8.655 C 20.274 8.121 20.02 7.684 19.685 7.267 C 19.367 6.87 18.919 6.427 18.383 5.896 L 16.942 4.467 Z" />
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
        <path d="M 16.414 13 L 17.824 11.602 C 18.949 10.487 19.512 9.93 19.598 9.251 C 19.609 9.167 19.614 9.084 19.614 9 M 16.414 5 L 17.824 6.398 C 18.949 7.513 19.512 8.07 19.598 8.749 C 19.609 8.833 19.614 8.916 19.614 9 M 18 19 H 10 C 7.239 19 5 16.761 5 14 C 5 11.239 7.239 9 10 9 H 19 H 19.614" pathLength={100} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className="ri-stroke-draw-path" />
        </svg>
      </span>
    );
  }
);
Arrows40.displayName = "Arrows40";
