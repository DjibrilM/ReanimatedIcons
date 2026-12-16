"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia26.css";

/**
 * `Multimedia26`
 *
 * - Category: `Multimedia`
 * - Animation preset: `pause-bars`
 */
export const Multimedia26 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia26(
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
        <path d="M 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 C 8.586 2.25 8.25 2.586 8.25 3 V 21 C 8.25 21.414 8.586 21.75 9 21.75 C 9.414 21.75 9.75 21.414 9.75 21 L 9.75 3 Z" />
        <path d="M 15.75 3 C 15.75 2.586 15.414 2.25 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 L 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 C 15.414 21.75 15.75 21.414 15.75 21 L 15.75 3 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-pause-bars" : "ri-hidden")}
        >
        <path d="M 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 C 8.586 2.25 8.25 2.586 8.25 3 V 21 C 8.25 21.414 8.586 21.75 9 21.75 C 9.414 21.75 9.75 21.414 9.75 21 L 9.75 3 Z" className="ri-part ri-part-1" />
        <path d="M 15.75 3 C 15.75 2.586 15.414 2.25 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 L 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 C 15.414 21.75 15.75 21.414 15.75 21 L 15.75 3 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Multimedia26.displayName = "Multimedia26";
