"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows24.css";

/**
 * `Arrows24`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export const Arrows24 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows24(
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
        <path d="M 16.528 6.467 C 16.234 6.176 15.759 6.178 15.467 6.472 C 15.176 6.766 15.178 7.241 15.472 7.533 L 17.235 9.28 C 17.951 9.989 18.441 10.477 18.773 10.891 C 18.881 11.025 18.966 11.143 19.031 11.25 L 4 11.25 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 L 19.031 12.75 C 18.966 12.857 18.881 12.975 18.773 13.109 C 18.441 13.523 17.951 14.011 17.235 14.72 L 15.472 16.467 C 15.178 16.759 15.176 17.234 15.467 17.528 C 15.759 17.822 16.234 17.824 16.528 17.533 L 18.323 15.754 C 18.999 15.084 19.551 14.536 19.943 14.049 C 20.35 13.541 20.645 13.026 20.724 12.408 C 20.741 12.273 20.75 12.136 20.75 12 C 20.75 11.864 20.741 11.727 20.724 11.592 C 20.645 10.974 20.35 10.459 19.943 9.951 C 19.551 9.464 18.999 8.916 18.323 8.246 L 16.528 6.467 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-right" : "ri-hidden")}
        >
        <path d="M 16.528 6.467 C 16.234 6.176 15.759 6.178 15.467 6.472 C 15.176 6.766 15.178 7.241 15.472 7.533 L 17.235 9.28 C 17.951 9.989 18.441 10.477 18.773 10.891 C 18.881 11.025 18.966 11.143 19.031 11.25 L 4 11.25 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 L 19.031 12.75 C 18.966 12.857 18.881 12.975 18.773 13.109 C 18.441 13.523 17.951 14.011 17.235 14.72 L 15.472 16.467 C 15.178 16.759 15.176 17.234 15.467 17.528 C 15.759 17.822 16.234 17.824 16.528 17.533 L 18.323 15.754 C 18.999 15.084 19.551 14.536 19.943 14.049 C 20.35 13.541 20.645 13.026 20.724 12.408 C 20.741 12.273 20.75 12.136 20.75 12 C 20.75 11.864 20.741 11.727 20.724 11.592 C 20.645 10.974 20.35 10.459 19.943 9.951 C 19.551 9.464 18.999 8.916 18.323 8.246 L 16.528 6.467 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows24.displayName = "Arrows24";
