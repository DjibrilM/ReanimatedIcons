"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows23.css";

/**
 * `Arrows23`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export const Arrows23 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows23(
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
        <path d="M 8.528 7.533 C 8.822 7.241 8.824 6.766 8.533 6.472 C 8.241 6.178 7.766 6.176 7.472 6.467 L 5.677 8.246 C 5.001 8.916 4.449 9.464 4.057 9.951 C 3.65 10.459 3.355 10.974 3.276 11.592 C 3.241 11.863 3.241 12.137 3.276 12.408 C 3.355 13.026 3.65 13.541 4.057 14.049 C 4.449 14.536 5.001 15.084 5.677 15.754 L 7.472 17.533 C 7.766 17.824 8.241 17.822 8.533 17.528 C 8.824 17.234 8.822 16.759 8.528 16.467 L 6.765 14.72 C 6.049 14.011 5.559 13.523 5.227 13.109 C 5.119 12.975 5.034 12.857 4.969 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 4.969 C 5.034 11.143 5.119 11.025 5.227 10.891 C 5.559 10.477 6.049 9.989 6.765 9.28 L 8.528 7.533 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-left" : "ri-hidden")}
        >
        <path d="M 8.528 7.533 C 8.822 7.241 8.824 6.766 8.533 6.472 C 8.241 6.178 7.766 6.176 7.472 6.467 L 5.677 8.246 C 5.001 8.916 4.449 9.464 4.057 9.951 C 3.65 10.459 3.355 10.974 3.276 11.592 C 3.241 11.863 3.241 12.137 3.276 12.408 C 3.355 13.026 3.65 13.541 4.057 14.049 C 4.449 14.536 5.001 15.084 5.677 15.754 L 7.472 17.533 C 7.766 17.824 8.241 17.822 8.533 17.528 C 8.824 17.234 8.822 16.759 8.528 16.467 L 6.765 14.72 C 6.049 14.011 5.559 13.523 5.227 13.109 C 5.119 12.975 5.034 12.857 4.969 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 4.969 C 5.034 11.143 5.119 11.025 5.227 10.891 C 5.559 10.477 6.049 9.989 6.765 9.28 L 8.528 7.533 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows23.displayName = "Arrows23";
