"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Menu4.css";

/**
 * `Menu4`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export const Menu4 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Menu4(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain" : "ri-visible")}
        >
        <path d="M 5 8.25 C 4.586 8.25 4.25 8.586 4.25 9 C 4.25 9.414 4.586 9.75 5 9.75 H 19 C 19.414 9.75 19.75 9.414 19.75 9 C 19.75 8.586 19.414 8.25 19 8.25 H 5 Z" />
        <path d="M 5 14.25 C 4.586 14.25 4.25 14.586 4.25 15 C 4.25 15.414 4.586 15.75 5 15.75 H 19 C 19.414 15.75 19.75 15.414 19.75 15 C 19.75 14.586 19.414 14.25 19 14.25 H 5 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-water-fill" : "ri-hidden")}
        >
        <path d="M 5 8.25 C 4.586 8.25 4.25 8.586 4.25 9 C 4.25 9.414 4.586 9.75 5 9.75 H 19 C 19.414 9.75 19.75 9.414 19.75 9 C 19.75 8.586 19.414 8.25 19 8.25 H 5 Z" className="ri-part ri-part-1" />
        <path d="M 5 14.25 C 4.586 14.25 4.25 14.586 4.25 15 C 4.25 15.414 4.586 15.75 5 15.75 H 19 C 19.414 15.75 19.75 15.414 19.75 15 C 19.75 14.586 19.414 14.25 19 14.25 H 5 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Menu4.displayName = "Menu4";
