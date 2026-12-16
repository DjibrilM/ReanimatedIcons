"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows21.css";

/**
 * `Arrows21`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export const Arrows21 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows21(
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
        <path d="M 12.75 4 C 12.75 3.586 12.414 3.25 12 3.25 C 11.586 3.25 11.25 3.586 11.25 4 L 11.25 19.031 C 11.143 18.966 11.025 18.881 10.891 18.773 C 10.477 18.441 9.989 17.951 9.28 17.235 L 7.533 15.472 C 7.241 15.178 6.766 15.176 6.472 15.467 C 6.178 15.759 6.176 16.234 6.467 16.528 L 8.246 18.323 C 8.916 18.999 9.464 19.551 9.951 19.943 C 10.459 20.35 10.974 20.645 11.592 20.724 C 11.863 20.759 12.137 20.759 12.408 20.724 C 13.026 20.645 13.541 20.35 14.049 19.943 C 14.536 19.551 15.084 18.999 15.754 18.323 L 17.533 16.528 C 17.824 16.234 17.822 15.759 17.528 15.467 C 17.234 15.176 16.759 15.178 16.467 15.472 L 14.72 17.235 C 14.011 17.951 13.523 18.441 13.109 18.773 C 12.975 18.881 12.857 18.966 12.75 19.031 L 12.75 4 Z" />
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
        <path d="M 12.75 4 C 12.75 3.586 12.414 3.25 12 3.25 C 11.586 3.25 11.25 3.586 11.25 4 L 11.25 19.031 C 11.143 18.966 11.025 18.881 10.891 18.773 C 10.477 18.441 9.989 17.951 9.28 17.235 L 7.533 15.472 C 7.241 15.178 6.766 15.176 6.472 15.467 C 6.178 15.759 6.176 16.234 6.467 16.528 L 8.246 18.323 C 8.916 18.999 9.464 19.551 9.951 19.943 C 10.459 20.35 10.974 20.645 11.592 20.724 C 11.863 20.759 12.137 20.759 12.408 20.724 C 13.026 20.645 13.541 20.35 14.049 19.943 C 14.536 19.551 15.084 18.999 15.754 18.323 L 17.533 16.528 C 17.824 16.234 17.822 15.759 17.528 15.467 C 17.234 15.176 16.759 15.178 16.467 15.472 L 14.72 17.235 C 14.011 17.951 13.523 18.441 13.109 18.773 C 12.975 18.881 12.857 18.966 12.75 19.031 L 12.75 4 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows21.displayName = "Arrows21";
