"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential4.css";

/**
 * ShieldCross (`Essential4`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldClose
 */
export const Essential4 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential4(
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
        <path d="M 21.027 7.707 C 21.638 4.52 18.841 1.723 15.654 2.334 L 6.505 4.089 C 4.516 4.47 2.926 5.976 2.42 7.932 C 1.412 11.837 5.034 15.407 8.923 14.263 C 9.03 14.231 9.13 14.331 9.098 14.439 C 7.955 18.328 11.524 21.95 15.43 20.941 C 17.386 20.436 18.891 18.845 19.273 16.856 L 21.027 7.707 Z M 15.937 3.807 C 18.082 3.396 19.966 5.279 19.554 7.425 L 17.8 16.574 C 17.528 17.989 16.454 19.127 15.054 19.489 C 12.257 20.211 9.728 17.614 10.537 14.862 C 10.904 13.615 9.746 12.457 8.5 12.824 C 5.747 13.633 3.15 11.104 3.873 8.307 C 4.234 6.907 5.373 5.833 6.788 5.562 L 15.937 3.807 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 15.654 2.334 C 18.841 1.723 21.638 4.521 21.027 7.708 L 19.273 16.857 C 18.891 18.845 17.386 20.436 15.43 20.941 C 11.524 21.95 7.955 18.328 9.098 14.439 C 9.13 14.332 9.03 14.232 8.923 14.264 C 5.034 15.407 1.412 11.838 2.42 7.932 C 2.926 5.976 4.516 4.471 6.505 4.089 L 15.654 2.334 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential4.displayName = "Essential4";
