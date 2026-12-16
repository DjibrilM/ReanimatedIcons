"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows27.css";

/**
 * `Arrows27`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export const Arrows27 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows27(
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
        <path d="M 14.528 7.533 C 14.822 7.241 14.824 6.766 14.533 6.472 C 14.241 6.178 13.766 6.176 13.472 6.467 L 11.677 8.246 C 11.001 8.916 10.449 9.464 10.057 9.951 C 9.65 10.459 9.355 10.974 9.276 11.592 C 9.241 11.863 9.241 12.137 9.276 12.408 C 9.355 13.026 9.65 13.541 10.057 14.049 C 10.449 14.536 11.001 15.084 11.677 15.754 L 13.472 17.533 C 13.766 17.824 14.241 17.822 14.533 17.528 C 14.824 17.234 14.822 16.759 14.528 16.467 L 12.765 14.72 C 12.049 14.011 11.559 13.523 11.227 13.109 C 10.904 12.708 10.793 12.45 10.764 12.219 C 10.745 12.073 10.745 11.927 10.764 11.781 C 10.793 11.55 10.904 11.292 11.227 10.891 C 11.559 10.477 12.049 9.989 12.765 9.28 L 14.528 7.533 Z" />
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
        <path d="M 14.528 7.533 C 14.822 7.241 14.824 6.766 14.533 6.472 C 14.241 6.178 13.766 6.176 13.472 6.467 L 11.677 8.246 C 11.001 8.916 10.449 9.464 10.057 9.951 C 9.65 10.459 9.355 10.974 9.276 11.592 C 9.241 11.863 9.241 12.137 9.276 12.408 C 9.355 13.026 9.65 13.541 10.057 14.049 C 10.449 14.536 11.001 15.084 11.677 15.754 L 13.472 17.533 C 13.766 17.824 14.241 17.822 14.533 17.528 C 14.824 17.234 14.822 16.759 14.528 16.467 L 12.765 14.72 C 12.049 14.011 11.559 13.523 11.227 13.109 C 10.904 12.708 10.793 12.45 10.764 12.219 C 10.745 12.073 10.745 11.927 10.764 11.781 C 10.793 11.55 10.904 11.292 11.227 10.891 C 11.559 10.477 12.049 9.989 12.765 9.28 L 14.528 7.533 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows27.displayName = "Arrows27";
