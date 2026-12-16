"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows22.css";

/**
 * `Arrows22`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export const Arrows22 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows22(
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
        <path d="M 12.408 3.276 C 12.137 3.241 11.863 3.241 11.592 3.276 C 10.974 3.355 10.459 3.65 9.951 4.057 C 9.464 4.449 8.916 5.001 8.246 5.677 L 6.467 7.472 C 6.176 7.766 6.178 8.241 6.472 8.533 C 6.766 8.824 7.241 8.822 7.533 8.528 L 9.28 6.765 C 9.989 6.049 10.477 5.559 10.891 5.227 C 11.025 5.119 11.143 5.034 11.25 4.969 L 11.25 20 C 11.25 20.414 11.586 20.75 12 20.75 C 12.414 20.75 12.75 20.414 12.75 20 L 12.75 4.969 C 12.857 5.034 12.975 5.119 13.109 5.227 C 13.523 5.559 14.011 6.049 14.72 6.765 L 16.467 8.528 C 16.759 8.822 17.234 8.824 17.528 8.533 C 17.822 8.241 17.824 7.766 17.533 7.472 L 15.754 5.677 C 15.084 5.001 14.536 4.449 14.049 4.057 C 13.541 3.65 13.026 3.355 12.408 3.276 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-up" : "ri-hidden")}
        >
        <path d="M 12.408 3.276 C 12.137 3.241 11.863 3.241 11.592 3.276 C 10.974 3.355 10.459 3.65 9.951 4.057 C 9.464 4.449 8.916 5.001 8.246 5.677 L 6.467 7.472 C 6.176 7.766 6.178 8.241 6.472 8.533 C 6.766 8.824 7.241 8.822 7.533 8.528 L 9.28 6.765 C 9.989 6.049 10.477 5.559 10.891 5.227 C 11.025 5.119 11.143 5.034 11.25 4.969 L 11.25 20 C 11.25 20.414 11.586 20.75 12 20.75 C 12.414 20.75 12.75 20.414 12.75 20 L 12.75 4.969 C 12.857 5.034 12.975 5.119 13.109 5.227 C 13.523 5.559 14.011 6.049 14.72 6.765 L 16.467 8.528 C 16.759 8.822 17.234 8.824 17.528 8.533 C 17.822 8.241 17.824 7.766 17.533 7.472 L 15.754 5.677 C 15.084 5.001 14.536 4.449 14.049 4.057 C 13.541 3.65 13.026 3.355 12.408 3.276 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows22.displayName = "Arrows22";
