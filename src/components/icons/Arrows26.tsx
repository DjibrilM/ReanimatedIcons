"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows26.css";

/**
 * `Arrows26`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export const Arrows26 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows26(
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
        <path d="M 11.781 10.764 C 11.927 10.745 12.073 10.745 12.219 10.764 C 12.45 10.793 12.708 10.904 13.109 11.227 C 13.523 11.559 14.011 12.049 14.72 12.765 L 16.467 14.528 C 16.759 14.822 17.234 14.824 17.528 14.533 C 17.822 14.241 17.824 13.766 17.533 13.472 L 15.754 11.677 C 15.084 11.001 14.536 10.449 14.049 10.057 C 13.541 9.65 13.026 9.355 12.408 9.276 C 12.137 9.241 11.863 9.241 11.592 9.276 C 10.974 9.355 10.459 9.65 9.951 10.057 C 9.464 10.449 8.916 11.001 8.246 11.677 L 6.467 13.472 C 6.176 13.766 6.178 14.241 6.472 14.533 C 6.766 14.824 7.241 14.822 7.533 14.528 L 9.28 12.765 C 9.989 12.049 10.477 11.559 10.891 11.227 C 11.292 10.904 11.55 10.793 11.781 10.764 Z" />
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
        <path d="M 11.781 10.764 C 11.927 10.745 12.073 10.745 12.219 10.764 C 12.45 10.793 12.708 10.904 13.109 11.227 C 13.523 11.559 14.011 12.049 14.72 12.765 L 16.467 14.528 C 16.759 14.822 17.234 14.824 17.528 14.533 C 17.822 14.241 17.824 13.766 17.533 13.472 L 15.754 11.677 C 15.084 11.001 14.536 10.449 14.049 10.057 C 13.541 9.65 13.026 9.355 12.408 9.276 C 12.137 9.241 11.863 9.241 11.592 9.276 C 10.974 9.355 10.459 9.65 9.951 10.057 C 9.464 10.449 8.916 11.001 8.246 11.677 L 6.467 13.472 C 6.176 13.766 6.178 14.241 6.472 14.533 C 6.766 14.824 7.241 14.822 7.533 14.528 L 9.28 12.765 C 9.989 12.049 10.477 11.559 10.891 11.227 C 11.292 10.904 11.55 10.793 11.781 10.764 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows26.displayName = "Arrows26";
