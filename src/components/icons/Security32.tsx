"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security32.css";

/**
 * `Security32`
 *
 * - Category: `Security`
 * - Animation preset: `scan-laser`
 */
export const Security32 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security32(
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
          className={cn("ri-layer", isActive ? "ri-outline-scan-drain" : "ri-visible")}
        >
        <path d="M 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 C 14.25 3.414 14.586 3.75 15 3.75 H 16 C 18.347 3.75 20.25 5.653 20.25 8 V 9 C 20.25 9.414 20.586 9.75 21 9.75 C 21.414 9.75 21.75 9.414 21.75 9 V 8 C 21.75 4.824 19.176 2.25 16 2.25 H 15 Z" />
        <path d="M 8 2.25 C 4.824 2.25 2.25 4.824 2.25 8 V 9 C 2.25 9.414 2.586 9.75 3 9.75 C 3.414 9.75 3.75 9.414 3.75 9 V 8 C 3.75 5.653 5.653 3.75 8 3.75 H 9 C 9.414 3.75 9.75 3.414 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 H 8 Z" />
        <path d="M 1 13.25 C 0.586 13.25 0.25 13.586 0.25 14 C 0.25 14.414 0.586 14.75 1 14.75 H 2.293 C 2.265 14.828 2.25 14.912 2.25 15 V 16 C 2.25 19.176 4.824 21.75 8 21.75 H 9 C 9.414 21.75 9.75 21.414 9.75 21 C 9.75 20.586 9.414 20.25 9 20.25 H 8 C 5.653 20.25 3.75 18.347 3.75 16 V 15 C 3.75 14.912 3.735 14.828 3.707 14.75 H 20.293 C 20.265 14.828 20.25 14.912 20.25 15 V 16 C 20.25 18.347 18.347 20.25 16 20.25 H 15 C 14.586 20.25 14.25 20.586 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 H 16 C 19.176 21.75 21.75 19.176 21.75 16 V 15 C 21.75 14.912 21.735 14.828 21.707 14.75 H 23 C 23.414 14.75 23.75 14.414 23.75 14 C 23.75 13.586 23.414 13.25 23 13.25 H 1 Z" />
        <path d="M 11.167 6 C 8.865 6 7 7.865 7 10.167 C 7 10.581 7.336 10.917 7.75 10.917 C 8.164 10.917 8.5 10.581 8.5 10.167 C 8.5 8.694 9.694 7.5 11.167 7.5 H 12.833 C 14.306 7.5 15.5 8.694 15.5 10.167 C 15.5 10.581 15.836 10.917 16.25 10.917 C 16.664 10.917 17 10.581 17 10.167 C 17 7.865 15.135 6 12.833 6 H 11.167 Z" />
        <path d="M 8.5 14.75 C 8.5 15.716 9.694 16.5 11.167 16.5 H 12.833 C 14.306 16.5 15.5 15.716 15.5 14.75 H 17 C 17 16.545 15.135 18 12.833 18 H 11.167 C 8.865 18 7 16.545 7 14.75 H 8.5 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-scan-laser" : "ri-hidden")}
        >
        <path d="M 14.25 3 C 14.25 2.586 14.586 2.25 15 2.25 H 16 C 19.176 2.25 21.75 4.824 21.75 8 V 9 C 21.75 9.414 21.414 9.75 21 9.75 C 20.586 9.75 20.25 9.414 20.25 9 V 8 C 20.25 5.653 18.347 3.75 16 3.75 H 15 C 14.586 3.75 14.25 3.414 14.25 3 Z" className="ri-part ri-part-1" />
        <path d="M 2.25 8 C 2.25 4.824 4.824 2.25 8 2.25 H 9 C 9.414 2.25 9.75 2.586 9.75 3 C 9.75 3.414 9.414 3.75 9 3.75 H 8 C 5.653 3.75 3.75 5.653 3.75 8 V 9 C 3.75 9.414 3.414 9.75 3 9.75 C 2.586 9.75 2.25 9.414 2.25 9 V 8 Z" className="ri-part ri-part-2" />
        <path d="M 0.25 14 C 0.25 13.586 0.586 13.25 1 13.25 H 23 C 23.414 13.25 23.75 13.586 23.75 14 C 23.75 14.414 23.414 14.75 23 14.75 H 21.707 C 21.735 14.828 21.75 14.912 21.75 15 V 16 C 21.75 19.176 19.176 21.75 16 21.75 H 15 C 14.586 21.75 14.25 21.414 14.25 21 C 14.25 20.586 14.586 20.25 15 20.25 H 16 C 18.347 20.25 20.25 18.347 20.25 16 V 15 C 20.25 14.912 20.265 14.828 20.293 14.75 H 16.899 C 16.481 16.61 14.82 18 12.833 18 H 11.167 C 9.18 18 7.519 16.61 7.101 14.75 H 3.707 C 3.735 14.828 3.75 14.912 3.75 15 V 16 C 3.75 18.347 5.653 20.25 8 20.25 H 9 C 9.414 20.25 9.75 20.586 9.75 21 C 9.75 21.414 9.414 21.75 9 21.75 H 8 C 4.824 21.75 2.25 19.176 2.25 16 V 15 C 2.25 14.912 2.265 14.828 2.293 14.75 H 1 C 0.586 14.75 0.25 14.414 0.25 14 Z" className="ri-part ri-part-3" />
        <path d="M 11.167 6 C 8.865 6 7 7.865 7 10.167 C 7 10.627 7.373 11 7.833 11 H 16.167 C 16.627 11 17 10.627 17 10.167 C 17 7.865 15.135 6 12.833 6 H 11.167 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
Security32.displayName = "Security32";
