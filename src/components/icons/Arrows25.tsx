"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows25.css";

/**
 * `Arrows25`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export const Arrows25 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows25(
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
        <path d="M 17.533 10.528 C 17.824 10.234 17.822 9.759 17.528 9.467 C 17.234 9.176 16.759 9.178 16.467 9.472 L 14.72 11.235 C 14.011 11.951 13.523 12.441 13.109 12.773 C 12.708 13.096 12.45 13.207 12.219 13.236 C 12.073 13.255 11.927 13.255 11.781 13.236 C 11.55 13.207 11.292 13.096 10.891 12.773 C 10.477 12.441 9.989 11.951 9.28 11.235 L 7.533 9.472 C 7.241 9.178 6.766 9.176 6.472 9.467 C 6.178 9.759 6.176 10.234 6.467 10.528 L 8.246 12.323 C 8.916 12.999 9.464 13.551 9.951 13.943 C 10.459 14.35 10.974 14.645 11.592 14.724 C 11.863 14.759 12.137 14.759 12.408 14.724 C 13.026 14.645 13.541 14.35 14.049 13.943 C 14.536 13.551 15.084 12.999 15.754 12.323 L 17.533 10.528 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-down" : "ri-hidden")}
        >
        <path d="M 17.533 10.528 C 17.824 10.234 17.822 9.759 17.528 9.467 C 17.234 9.176 16.759 9.178 16.467 9.472 L 14.72 11.235 C 14.011 11.951 13.523 12.441 13.109 12.773 C 12.708 13.096 12.45 13.207 12.219 13.236 C 12.073 13.255 11.927 13.255 11.781 13.236 C 11.55 13.207 11.292 13.096 10.891 12.773 C 10.477 12.441 9.989 11.951 9.28 11.235 L 7.533 9.472 C 7.241 9.178 6.766 9.176 6.472 9.467 C 6.178 9.759 6.176 10.234 6.467 10.528 L 8.246 12.323 C 8.916 12.999 9.464 13.551 9.951 13.943 C 10.459 14.35 10.974 14.645 11.592 14.724 C 11.863 14.759 12.137 14.759 12.408 14.724 C 13.026 14.645 13.541 14.35 14.049 13.943 C 14.536 13.551 15.084 12.999 15.754 12.323 L 17.533 10.528 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows25.displayName = "Arrows25";
