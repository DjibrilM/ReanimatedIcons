"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential6.css";

/**
 * ShieldSearch (`Essential6`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 */
export const Essential6 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential6(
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
        <path d="M 7.707 2.334 C 4.52 1.723 1.723 4.521 2.334 7.707 L 4.089 16.856 C 4.47 18.845 5.976 20.436 7.932 20.941 C 11.837 21.95 15.407 18.328 14.263 14.439 C 14.231 14.331 14.331 14.231 14.439 14.263 C 18.328 15.407 21.95 11.837 20.941 7.932 C 20.436 5.975 18.845 4.47 16.856 4.089 L 7.707 2.334 Z M 3.807 7.425 C 3.396 5.279 5.279 3.396 7.425 3.807 L 16.574 5.562 C 17.989 5.833 19.127 6.907 19.489 8.307 C 20.211 11.104 17.614 13.633 14.862 12.824 C 13.615 12.457 12.457 13.615 12.824 14.862 C 13.633 17.614 11.104 20.211 8.307 19.489 C 6.907 19.127 5.833 17.988 5.562 16.574 L 3.807 7.425 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 2.334 7.708 C 1.723 4.521 4.52 1.723 7.707 2.334 L 16.856 4.089 C 18.845 4.471 20.436 5.976 20.941 7.932 C 21.95 11.838 18.328 15.407 14.439 14.264 C 14.331 14.232 14.231 14.332 14.263 14.439 C 15.407 18.328 11.837 21.95 7.932 20.941 C 5.976 20.436 4.47 18.845 4.089 16.857 L 2.334 7.708 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential6.displayName = "Essential6";
